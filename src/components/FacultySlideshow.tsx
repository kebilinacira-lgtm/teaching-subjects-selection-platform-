import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Pause, Play, RefreshCw, ImageIcon } from 'lucide-react';

interface SlideImage {
  url: string;
  title: string;
}

const FACULTY_IMAGES: SlideImage[] = [
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0009.jpg',
    title: 'كلية الرياضيات وعلوم المادة 🏫'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0013.jpg',
    title: 'مبنى إدارة الكلية والعمادة 🏢'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0007.jpg',
    title: 'القاعات والمدرجات الدراسية الحديثة 📝'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0018.jpg',
    title: 'المخابر العلمية والبحثية المفتوحة 🧪'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0020.jpg',
    title: 'الساحة الرئيسية والحرم الجامعي 🌳'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0024.jpg',
    title: 'الملتقيات وحيوية النشاطات الطلابية 🎨'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0031.jpg',
    title: 'فضاء المطالعة والمكتبة المركزية 📚'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0054.jpg',
    title: 'مخابر الحوسبة والإعلام الآلي 💻'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0052.jpg',
    title: 'الهياكل البيداغوجية والخدمية 🧭'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG-20250716-WA0066.jpg',
    title: 'الفعاليات الأكاديمية والمؤتمرات 🎤'
  },
  {
    url: 'https://fmsm.univ-ouargla.dz/images/timetable-2026/IMG_0013.jpeg',
    title: 'البحوث العلمية ومشاريع التخرج 🔬'
  }
];

export default function FacultySlideshow() {
  // Start with a random index to look completely fresh on every load
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    return Math.floor(Math.random() * FACULTY_IMAGES.length);
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Trigger a random slide change
  const handleRandomSlide = () => {
    setCurrentIndex((prevIndex) => {
      if (FACULTY_IMAGES.length <= 1) return 0;
      let nextIdx = Math.floor(Math.random() * FACULTY_IMAGES.length);
      // Ensure we don't pick the exact same index twice in a row for maximum dynamism
      while (nextIdx === prevIndex) {
        nextIdx = Math.floor(Math.random() * FACULTY_IMAGES.length);
      }
      return nextIdx;
    });
    setProgress(0);
  };

  // Step manually to next index
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % FACULTY_IMAGES.length);
    setProgress(0);
  };

  // Step manually to previous index
  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + FACULTY_IMAGES.length) % FACULTY_IMAGES.length);
    setProgress(0);
  };

  // Progress bar and automatic advance timer loop
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const intervalTime = 50; // increment every 50ms
    const totalDuration = 5000; // 5 seconds per slide
    const steps = totalDuration / intervalTime;

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Time to trigger random slide automatically
          handleRandomSlide();
          return 0;
        }
        return prev + (100 / steps);
      });
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex]);

  const currentSlide = FACULTY_IMAGES[currentIndex];

  return (
    <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 animate-fade-in print:hidden">
      <div className="relative p-1.5 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl overflow-hidden group hover:scale-[1.02] transition-all duration-300">
        
        {/* Aspect ratio frame for the slideshow images */}
        <div className="relative h-48 sm:h-56 lg:h-44 xl:h-48 w-full rounded-2xl overflow-hidden bg-slate-900">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.05, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={currentSlide.url}
                alt={currentSlide.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/30 to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Badge indicator */}
          <div className="absolute top-2.5 right-2.5 bg-emerald-600/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-emerald-400/20 flex items-center gap-1 shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-200 animate-pulse" />
            <span className="text-[9.5px] font-black tracking-wide text-white font-sans">معاينة الكلية الحية</span>
            <span className="text-[10px] text-emerald-200 font-bold ml-1">{currentIndex + 1}/{FACULTY_IMAGES.length}</span>
          </div>

          {/* Randomizer indicator icon */}
          <div className="absolute top-2.5 left-2.5 bg-slate-900/75 backdrop-blur-xs p-1.5 rounded-xl border border-white/10 cursor-pointer hover:bg-slate-800 transition-colors"
               onClick={handleRandomSlide} title="تغيير الصورة عشوائياً">
            <RefreshCw className="w-3.5 h-3.5 text-slate-300 animate-spin-slow hover:text-emerald-450" />
          </div>

          {/* Slide Description & Controls overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col gap-1.5 text-right">
            
            <AnimatePresence mode="wait">
              <motion.span 
                key={currentIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-[11px] font-extrabold text-white leading-relaxed font-sans drop-shadow-md text-emerald-300"
              >
                {currentSlide.title}
              </motion.span>
            </AnimatePresence>

            <div className="flex items-center justify-between gap-2 mt-0.5">
              {/* Manual Nav buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer border border-white/5"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-6 h-6 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition-all cursor-pointer shadow-xs border border-emerald-500/10"
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer border border-white/5"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Progress visualizer label */}
              <span className="text-[9px] font-bold text-slate-300 tracking-wide font-sans flex items-center gap-1.5">
                <span>كلية الرياضيات وعلوم المادة ورقلة</span>
                <ImageIcon className="w-3 h-3 text-emerald-400" />
              </span>
            </div>

          </div>

          {/* Slide Duration Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
            <div 
              className="h-full bg-gradient-to-l from-emerald-500 to-teal-400 transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}
