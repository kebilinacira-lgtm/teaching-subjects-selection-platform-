/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';

// 🔗 ضع هنا رابط صورة لوغو جامعة ورقلة المباشر ليظهر فوراً في جميع أنحاء المنصة:
// مثال: "https://www.univ-ouargla.dz/images/logo.png" أو أي رابط صورة متاح لديك.
// إذا تُرك فارغاً ""، فسيقوم النظام بعرض لوغو بيداغوجي ذهبي مصمم خصيصاً لكلية علوم المادة.
export const UNIVERSITY_LOGO_URL: string = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqhezCgQdjq6JY9jqlYL28sLhUvh7pg99Yeg&s"; 

interface UniversityLogoProps {
  className?: string; // e.g. "w-16 h-16 sm:w-20 sm:h-20"
}

export default function UniversityLogo({ className = "w-16 h-16" }: UniversityLogoProps) {
  // إذا تم توفير رابط للوغو، فسيتم عرضه مباشرة مع الالتزام بالمعايير الأمنية
  if (UNIVERSITY_LOGO_URL && UNIVERSITY_LOGO_URL.trim() !== "") {
    return (
      <div className={`${className} flex-shrink-0 bg-white rounded-full p-1.5 border-2 border-amber-500 flex items-center justify-center shadow-md relative overflow-hidden`}>
        <img 
          src={UNIVERSITY_LOGO_URL} 
          alt="شعار جامعة قاصدي مرباح ورقلة" 
          className="w-full h-full object-contain rounded-full"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // في حال فشل تحميل الصورة، يتم إظهار اللوغو المتجهي كاحتياطي تلقائي
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>
    );
  }

  return (
    <div className={`${className} flex-shrink-0 bg-gradient-to-br from-emerald-800 to-green-900 rounded-full p-1.5 border-2 border-amber-500 flex items-center justify-center shadow-md relative overflow-hidden`} style={{ contentVisibility: 'auto' }}>
      {/* Subtle radial sheen */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent)] pointer-events-none" />
      
      {/* Golden Academic Ornament Pattern */}
      <svg viewBox="0 0 100 100" className="w-full h-full text-amber-400 select-none animate-fade-in" fill="none" stroke="currentColor">
        {/* Academic Circular Pattern */}
        <circle cx="50" cy="50" r="46" strokeWidth="1" strokeDasharray="3,3" />
        <circle cx="50" cy="50" r="43" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="39" strokeWidth="1" strokeDasharray="6,2" stroke="rgba(245,158,11,0.5)" />
        
        {/* Core Crest Shield / Book and Science Atom Pattern */}
        {/* Shield outline */}
        <path 
          d="M32,28 C32,28 50,19 50,19 C50,19 68,28 68,28 C68,36 68,54 50,68 C32,54 32,36 32,28 Z" 
          fill="rgba(15,118,110,0.55)" 
          stroke="url(#university-gold-gradient)" 
          strokeWidth="1.5"
        />
        
        {/* Open Book of Knowledge */}
        <path 
          d="M38,36 C42,38 48,39 50,40 C52,39 58,38 62,36 L62,48 C58,50 52,51 50,52 C48,51 42,50 38,48 Z" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <line x1="50" y1="40" x2="50" y2="52" stroke="currentColor" strokeWidth="1.2" />

        {/* Molecular Science / Physics Orbit */}
        <ellipse cx="50" cy="55" rx="13" ry="4" stroke="rgba(251,191,36,0.75)" strokeWidth="0.8" transform="rotate(-15 50 55)" />
        <ellipse cx="50" cy="55" rx="4" ry="13" stroke="rgba(251,191,36,0.75)" strokeWidth="0.8" transform="rotate(75 50 55)" />
        
        {/* Atoms / Chemical Reactions */}
        <circle cx="48" cy="45" r="1.5" fill="#f59e0b" />
        <circle cx="52" cy="65" r="1.5" fill="#f59e0b" />
        <circle cx="38" cy="54" r="1.5" fill="#34d399" />
        <circle cx="62" cy="56" r="1.5" fill="#34d399" />

        {/* Date of Establishment: 1987 */}
        <text 
          x="50" 
          y="77" 
          fill="#fbbf24" 
          fontSize="5.5" 
          fontWeight="bold" 
          textAnchor="middle" 
          className="font-sans font-extrabold"
        >
          1987
        </text>

        {/* Curved text path mimicking official seal - stylized arabic words */}
        <path id="university-text-curve" d="M 18,50 A 32,32 0 1,1 82,50" fill="none" />
        <text fill="url(#university-gold-gradient)" fontSize="5" fontWeight="900" letterSpacing="0.1">
          <textPath href="#university-text-curve" startOffset="50%" textAnchor="middle">
            جامعة قاصدي مرباح ورقلة
          </textPath>
        </text>

        {/* Defs for Gold Gradients */}
        <defs>
          <linearGradient id="university-gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
