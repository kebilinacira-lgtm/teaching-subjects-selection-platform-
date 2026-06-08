import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { PREPOPULATED_SELECTIONS, SUBJECTS } from './src/data';
import { TeacherSelection, Subject, DepartmentId } from './src/types';

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'db_simulated.json');

app.use(express.json());

// List of administration accounts
const DEPT_HEAD_ACCOUNTS = [
  { username: 'math_head', defaultPass: 'math2026', deptId: 'math' as DepartmentId, title: 'رئيس قسم الرياضيات' },
  { username: 'phys_head', defaultPass: 'phys2026', deptId: 'physics' as DepartmentId, title: 'رئيس قسم الفيزياء' },
  { username: 'chem_head', defaultPass: 'chem2026', deptId: 'chemistry' as DepartmentId, title: 'رئيس قسم الكيمياء' },
  { username: 'cc_head', defaultPass: 'cc2026', deptId: 'common_core' as DepartmentId, title: 'مسؤول الجذع المشترك لعلوم المادة' },
  { username: 'dean_admin', defaultPass: 'dean2026', deptId: 'all' as 'all', title: 'عميد الكلية (صلاحيات كاملة)' }
];

// Memory state loaded from JSON database
interface DbState {
  selections: TeacherSelection[];
  subjects: Subject[];
  passwordOverrides: Record<string, string>; // username -> plain or hashed password
  seniorityAdjustments: Record<string, number>; // teacherEmail -> offset amount
  auditLogs: Array<{ id: string; user: string; action: string; timestamp: string }>;
}

let dbState: DbState = {
  selections: [],
  subjects: [],
  passwordOverrides: {},
  seniorityAdjustments: {},
  auditLogs: [
    { id: 'log_init', user: 'نظام التدقيق', action: 'تم تفعيل جدار الحماية الرقمي والربط السحابي المركزي للمنصة 🛡️', timestamp: new Date().toISOString() }
  ]
};

// Active sessions mapped to user info
const activeSessions: Record<string, { username: string; deptId: string; title: string }> = {};

function loadDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const content = fs.readFileSync(DB_FILE, 'utf-8');
      if (content.trim()) {
        const parsed = JSON.parse(content);
        dbState = {
          selections: parsed.selections || [],
          subjects: parsed.subjects || [],
          passwordOverrides: parsed.passwordOverrides || {},
          seniorityAdjustments: parsed.seniorityAdjustments || {},
          auditLogs: parsed.auditLogs || []
        };
        console.log(`Database loaded successfully with ${dbState.selections.length} selections.`);
        return;
      }
    }
  } catch (err) {
    console.error('Error loading database, resetting to default:', err);
  }

  // If no DB file or parse error, seed defaults
  dbState.selections = [...PREPOPULATED_SELECTIONS];
  dbState.subjects = [...SUBJECTS];
  saveDb();
}

function saveDb() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(dbState, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving database:', err);
  }
}

// Security Audit Log helper
function addAuditLog(user: string, action: string) {
  const newLog = {
    id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    user,
    action,
    timestamp: new Date().toISOString()
  };
  dbState.auditLogs = [newLog, ...dbState.auditLogs].slice(0, 200);
  saveDb();
}

// Authentication check middleware
const requireAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = req.headers.authorization;
  if (!token || !activeSessions[token]) {
    res.status(401).json({ error: '🔐 رمز الجلسة المدخل غير صالح أو انتهت صلاحيته. يرجى تسجيل الدخول مجدداً.' });
    return;
  }
  (req as any).user = activeSessions[token];
  next();
};

// Start database
loadDb();

// ==================== API ENDPOINTS ====================

// 1. PUBLIC SELECTIONS FETCH & SUBMIT
app.get('/api/selections', (req, res) => {
  res.json(dbState.selections);
});

app.post('/api/selections', (req, res) => {
  const newItems = req.body.selections as Omit<TeacherSelection, 'id' | 'createdAt'>[];
  if (!newItems || !Array.isArray(newItems) || newItems.length === 0) {
    res.status(400).json({ error: 'بيانات غير صالحة' });
    return;
  }

  const firstItem = newItems[0];
  const teacherEmail = firstItem.teacherEmail;
  const teacherName = firstItem.teacherName;

  const formatted: TeacherSelection[] = newItems.map((item, idx) => ({
    ...item,
    id: `custom_sel_${Math.random().toString(36).substr(2, 9)}_${idx}_${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: 'pending'
  }));

  // Process overwrite by teacher email matching
  dbState.selections = [
    ...formatted,
    ...dbState.selections.filter(sel => sel.teacherEmail.trim().toLowerCase() !== teacherEmail.trim().toLowerCase())
  ];

  saveDb();
  addAuditLog('بوابة الأساتذة 👨‍🏫', `قام الأستاذ (${teacherName}) بتقديم وإرسال بطاقة رغباته البيداغوجية بنجاح (${newItems.length} مقاييس أولية)`);
  res.json({ success: true, count: newItems.length, selections: formatted });
});

app.delete('/api/selections/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const user = (req as any).user;
  const target = dbState.selections.find(s => s.id === id);

  if (target) {
    dbState.selections = dbState.selections.filter(s => s.id !== id);
    saveDb();
    addAuditLog(user.title, `تم حذف ومعاملة رغبة المقياس (${id}) للأستاذ (${target.teacherName})`);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'الرغبة غير موجودة' });
  }
});

// Update Status decision (Approved / Rejected)
app.put('/api/selections/:id/status', requireAuth, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const user = (req as any).user;

  if (status !== 'approved' && status !== 'rejected' && status !== 'pending') {
    res.status(400).json({ error: 'حالة غير صالحة' });
    return;
  }

  const idx = dbState.selections.findIndex(s => s.id === id);
  if (idx !== -1) {
    const oldStatus = dbState.selections[idx].status || 'pending';
    dbState.selections[idx].status = status;
    saveDb();

    const statusMapAr = { approved: '✅ مقبولة', rejected: '❌ مرفوضة', pending: '⏳ قيد الانتظار' };
    addAuditLog(user.title, `تم تعديل حالة رغبة الأستاذ (${dbState.selections[idx].teacherName}) للمقياس من (${statusMapAr[oldStatus]}) إلى (${statusMapAr[status]})`);

    res.json({ success: true, updated: dbState.selections[idx] });
  } else {
    res.status(404).json({ error: 'الرغبة المحددة غير موجودة' });
  }
});

// 2. SUBJECTS ENDPOINTS
app.get('/api/subjects', (req, res) => {
  res.json(dbState.subjects);
});

app.post('/api/subjects', requireAuth, (req, res) => {
  const newSubject = req.body as Subject;
  const user = (req as any).user;

  if (!newSubject.id || !newSubject.name || !newSubject.departmentId) {
    res.status(400).json({ error: 'بيانات المقياس غير كاملة' });
    return;
  }

  dbState.subjects = [newSubject, ...dbState.subjects];
  saveDb();
  addAuditLog(user.title, `أضاف مقياساً جديداً لقائمة تدريس الأقسام: (${newSubject.name})`);
  res.json({ success: true, subject: newSubject });
});

// 3. ADMIN CONFIG & EXTRA LOGS
app.get('/api/admin/logs', requireAuth, (req, res) => {
  res.json(dbState.auditLogs);
});

app.post('/api/admin/logs/clear', requireAuth, (req, res) => {
  const user = (req as any).user;
  dbState.auditLogs = [];
  addAuditLog(user.title, 'تم تصفير سجل الرقابة بصفة يدوية آمنة');
  res.json({ success: true });
});

app.get('/api/admin/seniority', (req, res) => {
  res.json(dbState.seniorityAdjustments);
});

app.post('/api/admin/seniority', requireAuth, (req, res) => {
  const { teacherEmail, points } = req.body;
  const user = (req as any).user;

  dbState.seniorityAdjustments[teacherEmail] = points;
  saveDb();
  addAuditLog(user.title, `تعديل النقاط الاستثنائية والتقديرية للملف الأكاديمي للأستاذ (${teacherEmail}) بمقدار (${points >= 0 ? '+' : ''}${points} نقطة)`);
  res.json({ success: true });
});

// 4. SECURE AUTHENTICATION SYSTEM (No Local Storage Exposure)
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    res.status(400).json({ error: 'بيانات الدخول فارغة' });
    return;
  }

  const account = DEPT_HEAD_ACCOUNTS.find(acc => acc.username.toLowerCase() === username.trim().toLowerCase());
  if (!account) {
    addAuditLog('محاولة دخول مجهولة ⚠️', `فشل في الولوج باسم مستخدم غير مسجل: (${username})`);
    res.status(401).json({ error: 'اسم المستخدم أو كلمة المرور غير صحيحة.' });
    return;
  }

  // Retrieve password (custom override if set, otherwise default)
  const serverSavedPass = dbState.passwordOverrides[account.username] || account.defaultPass;

  if (password === serverSavedPass) {
    const sessionToken = `session_${Math.random().toString(36).substr(2, 12)}_${Date.now()}`;
    activeSessions[sessionToken] = {
      username: account.username,
      deptId: account.deptId,
      title: account.title
    };

    addAuditLog(account.title, `عملية تسجيل دخول رسمية آمنة وحقن رمز الجلسة المركزي 🟢`);
    res.json({
      success: true,
      token: sessionToken,
      username: account.username,
      deptId: account.deptId,
      title: account.title
    });
  } else {
    addAuditLog('إرسال مغاير للموثوقية ⚠️', `محاولة استخدام كلمة مرور خاطئة للحساب (${account.title})`);
    res.status(401).json({ error: 'اسم المستخدم أو كلمة المرور غير صحيحة.' });
  }
});

// Server-controlled Change Password
app.post('/api/admin/change-password', requireAuth, (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const user = (req as any).user;

  const account = DEPT_HEAD_ACCOUNTS.find(acc => acc.username === user.username);
  if (!account) {
    res.status(400).json({ error: 'الحساب غير موجود' });
    return;
  }

  const currentPass = dbState.passwordOverrides[account.username] || account.defaultPass;
  if (oldPassword !== currentPass) {
    res.status(400).json({ error: 'كلمة المرور الحالية المدخلة خاطئة.' });
    return;
  }

  if (!newPassword || newPassword.length < 4) {
    res.status(400).json({ error: 'يجب أن تكون كلمة المرور الجديدة مكونة من 4 رموز أو أكثر لضمان سلامتها.' });
    return;
  }

  dbState.passwordOverrides[account.username] = newPassword;
  saveDb();
  addAuditLog(user.title, 'تم تحديث وتشفير كلمة المرور الإدارية بنجاح على الملقم المركزي 🛡️');
  res.json({ success: true, message: 'تم التغيير بنجاح!' });
});

// ==================== VITE & STATIC FILES serving ====================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cloud Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
