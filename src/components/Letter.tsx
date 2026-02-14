"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";

interface LetterProps {
  isOpen: boolean;
  onClose?: () => void;
}

export function Letter({ isOpen, onClose }: LetterProps) {
  const [page, setPage] = useState(1);
  const totalPages = 2; // Map + Letter

  const nextPage = () => setPage(p => Math.min(p + 1, totalPages));
  const prevPage = () => setPage(p => Math.max(p - 1, 1));
  // Audio State
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Time State
  const [timeEC, setTimeEC] = useState("");
  const [timeUK, setTimeUK] = useState("");

  useEffect(() => {
    // Initialize Audio
    if (typeof window !== "undefined") {
        audioRef.current = new Audio("/song.mp3");
        audioRef.current.loop = true;
        // Start from 1:30 (90 seconds)
        audioRef.current.currentTime = 90;
    }

    // Time Update Function
    const updateTime = () => {
      const now = new Date();
      setTimeEC(now.toLocaleTimeString("en-US", { timeZone: "America/Guayaquil", hour: "2-digit", minute: "2-digit" }));
      setTimeUK(now.toLocaleTimeString("en-US", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" }));
    };
    
    updateTime(); // Initial call
    const timer = setInterval(updateTime, 1000 * 60); // Update every minute

    return () => {
        clearInterval(timer);
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }
    };
  }, []);

  const handleBottleClick = () => {
    if (audioRef.current) {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(e => console.log("Audio play failed (user interaction needed first)", e));
        }
        setIsPlaying(!isPlaying);
        setShowMessage(!showMessage);
    }
  };
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center p-4 md:p-8 overflow-y-auto bg-stone-100 bg-grain selection:bg-rose-100 selection:text-rose-900">
      <AnimatePresence mode="wait">
        {page === 1 && (
          <motion.div
            key="page-1"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-6xl bg-white/60 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.1),0_10px_30px_-15px_rgba(244,63,94,0.2)] p-6 md:p-12 relative overflow-hidden border border-white/40 ring-1 ring-white/60"
          >
            {/* Map Container - Floating Animation */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full aspect-[4/3] md:aspect-video rounded-2xl overflow-hidden bg-blue-50/30 mb-8 shadow-inner border border-blue-100/50"
            >
               {/* World Map Image */}
                <img 
                    src="/mapamundi.svg" 
                    alt="World Map" 
                    className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply pointer-events-none sepia-[.30]"
                />

                  {/* LOCATIONS & LINE OVERLAY */}
                  <div className="absolute inset-0">
                    <svg viewBox="0 0 1000 500" className="w-full h-full pointer-events-none overflow-visible">
                      <defs>
                        <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#f472b6" /> {/* Pink-400 */}
                          <stop offset="100%" stopColor="#ef4444" /> {/* Red-500 */}
                        </linearGradient>
                        <filter id="glow">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Connection Line - Romantic Gradient & Glow */}
                      {/* OUTBOUND: Ecuador -> UK (0s - 3s) */}
                      <motion.path
                        d="M266,344 Q360,120 455,173" 
                        fill="none"
                        stroke="url(#line-gradient)"
                        strokeWidth="4"
                        strokeDasharray="10,10"
                        strokeLinecap="round"
                        filter="url(#glow)"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ 
                            pathLength: [0, 1, 1, 0, 0], // Draw, Stay, Erase/Hide
                            opacity: [0, 1, 1, 0, 0] 
                        }}
                        transition={{ 
                            duration: 6, // Total cycle 6s (3s out, 3s back)
                            times: [0, 0.4, 0.5, 0.5, 1], // Active first half
                            ease: "easeInOut",
                            repeat: Infinity,
                        }}
                      />

                      {/* RETURN: UK -> Ecuador (3s - 6s) */}
                      <motion.path
                        d="M455,173 Q360,120 266,344" // Reverse Path
                        fill="none"
                        stroke="url(#line-gradient)"
                        strokeWidth="4"
                        strokeDasharray="10,10"
                        strokeLinecap="round"
                        filter="url(#glow)"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ 
                            pathLength: [0, 0, 1, 1, 0], // Wait, Draw, Stay, Erase
                            opacity: [0, 0, 1, 1, 0] 
                        }}
                        transition={{ 
                            duration: 6, // Total cycle 6s
                            times: [0, 0.5, 0.9, 1, 1], // Active second half
                            ease: "easeInOut",
                            repeat: Infinity,
                        }}
                        whileHover={{ strokeWidth: 5, filter: "drop-shadow(0 0 8px #f472b6)" }}
                      />




                    </svg>

                       {/* Distance Title - Top Center */}
                       {/* Distance Title - Top Center */}
                       {/* Distance Title - Premium "Stamp" Style */}
                       <div className="absolute top-2 md:top-6 left-1/2 -translate-x-1/2 bg-[#fffdf0] px-3 py-1.5 md:px-6 md:py-2 rounded-lg border-2 md:border-4 border-double border-rose-200/60 shadow-[0_4px_15px_rgba(0,0,0,0.05)] z-20 w-auto max-w-[95%] -rotate-2 transform hover:rotate-0 transition-transform duration-500">
                           <div className="text-center flex flex-col items-center">
                               <span className="block text-[7px] md:text-[10px] font-bold text-rose-400 uppercase tracking-[0.15em] md:tracking-[0.2em] mb-0.5 md:mb-1">Air Mail • Priority</span>
                               <span className="text-xs md:text-xl font-serif text-rose-950 font-medium whitespace-nowrap border-t border-rose-100 pt-0.5 md:pt-1 w-full relative">
                                   9,059 km <span className="text-rose-300 mx-0.5 md:mx-1">~</span> 5,629 miles
                               </span>
                           </div>
                       </div>
                       
                        {/* MESSAGE IN A BOTTLE - Atlantic Ocean (approx level of Argentina) */}
                        <div 
                            className="absolute left-[38%] top-[65%] -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 group"
                            onClick={handleBottleClick}
                        >
                            <motion.div
                                animate={{ y: [0, -5, 0], rotate: [0, 5, -5, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="relative"
                            >
                                <div className="text-3xl md:text-4xl filter drop-shadow-lg group-hover:scale-110 transition-transform">🍾</div>
                                <span className="absolute -top-2 -right-2 flex h-2 w-2 md:h-3 md:w-3">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-full w-full bg-yellow-500"></span>
                                </span>
                            </motion.div>
                            
                            {/* Message Modal/Tooltip */}
                            <AnimatePresence>
                                {showMessage && (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        className="absolute left-full ml-2 top-0 w-40 md:w-48 bg-white/95 backdrop-blur-md p-3 md:p-4 rounded-xl shadow-2xl border border-yellow-200 z-40 origin-top-left"
                                    >
                                        <p className="text-[10px] md:text-xs text-stone-500 italic mb-1 md:mb-2">♪ Now Playing: Our Song</p>
                                        <p className="text-xs md:text-sm font-serif text-stone-800 leading-snug">
                                            "Cada ola en este océano lleva un 'TQM' mío hacia ti..." 🌊💌
                                        </p>
                                        <button className="mt-2 text-[9px] md:text-[10px] text-red-500 font-bold underline">Click bottle to close</button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                       {/* Facts Container - Bottom Right */}
                       <div className="hidden md:flex absolute bottom-4 right-4 flex-col gap-3 z-20 max-w-[200px]">
                           {/* Ecuador Fact */}
                           {/* Ecuador Fact - Elegant Card */}
                           <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1 }}
                                className="bg-white/70 backdrop-blur-md p-3 md:p-4 rounded-2xl shadow-lg border border-white/50 ring-1 ring-rose-50"
                             >
                                <h4 className="text-[10px] md:text-xs font-bold text-rose-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <span className="text-lg">🇪🇨</span> Ecuador
                                </h4>
                                <p className="text-[10px] md:text-xs text-stone-600 leading-relaxed font-medium">
                                    Home to the "Middle of the World" and eternal spring. 🌹
                                </p>
                             </motion.div>

                           {/* UK Fact - Elegant Card */}
                           <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 3.5 }}
                                className="bg-white/70 backdrop-blur-md p-3 md:p-4 rounded-2xl shadow-lg border border-white/50 ring-1 ring-blue-50"
                             >
                                <h4 className="text-[10px] md:text-xs font-bold text-blue-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <span className="text-lg">🇬🇧</span> UK
                                </h4>
                                <p className="text-[10px] md:text-xs text-stone-600 leading-relaxed font-medium">
                                    Land of history, tea, and royal traditions. ☕👑
                                </p>
                             </motion.div>
                       </div>

                    {/* Ecuador Dot - Left: 26.6%, Top: 68.7% */}
                    <div className="absolute left-[26.6%] top-[68.7%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10">
                        <div className="relative flex flex-col items-center group">
                            {/* Ripple Effect */}
                            <span className="absolute w-6 h-6 md:w-8 md:h-8 bg-pink-400 rounded-full animate-ping opacity-20"></span>
                            <span className="absolute w-4 h-4 md:w-6 md:h-6 bg-red-500 rounded-full animate-ping opacity-40 delay-75"></span>
                            
                            {/* Heart Icon */}
                            <motion.div 
                                animate={{ scale: [1, 1.2, 1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                className="relative z-10 text-red-600 drop-shadow-md"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="white" strokeWidth="2">
                                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                            </motion.div>
                            
                            {/* Label & Clock */}
                            <div className="absolute top-full mt-1 md:mt-2 flex flex-col items-center">
                                <span className="text-[9px] md:text-sm font-bold text-red-600 bg-white/90 px-2 py-0.5 md:px-3 md:py-1 rounded-full shadow-md whitespace-nowrap border border-pink-100 font-serif mb-0.5 md:mb-1">
                                    Ecuador
                                </span>
                                <span className="text-[9px] md:text-xs font-mono font-bold text-stone-900 bg-white/95 px-1.5 md:px-2 py-0.5 rounded-md border border-stone-300 shadow-sm">
                                    {timeEC}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* UK Dot - Left: 45.5%, Top: 34.5% */}
                    <div className="absolute left-[45.5%] top-[34.5%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10">
                         <div className="relative flex flex-col items-center">
                             <motion.div 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 3, type: "spring" }}
                                className="relative z-10 scale-75 md:scale-100"
                             >
                                {/* Ripple Effect (Only after arrival) */}
                                <span className="absolute inset-0 -m-1 md:-m-2 w-8 h-8 md:w-10 md:h-10 bg-pink-400 rounded-full animate-ping opacity-20"></span>
                                
                                {/* Heart Icon */}
                                <motion.div 
                                    animate={{ scale: [1, 1.2, 1, 1.2, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="text-red-600 drop-shadow-md"
                                >
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="white" strokeWidth="2">
                                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                    </svg>
                                </motion.div>
                             </motion.div>
                            
                            {/* Label & Clock */}
                            <motion.div 
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 3.2 }}
                                className="absolute top-full mt-1 md:mt-2 flex flex-col items-center"
                            >
                                <span className="text-[9px] md:text-sm font-bold text-red-600 bg-white/90 px-2 py-0.5 md:px-3 md:py-1 rounded-full shadow-md whitespace-nowrap border border-pink-100 font-serif mb-0.5 md:mb-1">
                                    UK
                                </span>
                                <span className="text-[9px] md:text-xs font-mono font-bold text-stone-900 bg-white/95 px-1.5 md:px-2 py-0.5 rounded-md border border-stone-300 shadow-sm">
                                    {timeUK}
                                </span>
                            </motion.div>
                        </div>
                    </div>
                  </div>
                </motion.div>

              <div className="mt-6 md:mt-8 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 px-4">
                  <p className="text-base md:text-lg font-serif italic text-stone-600 text-center md:text-left max-w-md leading-snug">
                    "Not even 5,629 miles can stop us from being incredible together"
                  </p>
                  
                  <motion.button 
                    onClick={nextPage}
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 25px -5px rgba(244, 63, 94, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-gradient-to-r from-rose-500 to-red-500 text-white px-8 py-3 rounded-full font-serif text-lg tracking-wide shadow-[0_10px_20px_-10px_rgba(244,63,94,0.5)] transition-all flex items-center gap-2 whitespace-nowrap border border-white/20 group"
                 >
                    <span className="group-hover:mr-2 transition-all">Read Letter</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                 </motion.button>
              </div>

            </motion.div>
          )}

          {/* PAGE 2: THE LETTER */}
          {page === 2 && (
            <motion.div
              key="page-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full flex-grow flex flex-col items-center"
            >
              <div className="mb-8 text-center w-full">
                <h2 className="text-3xl md:text-5xl font-bold text-rose-600 mb-6 font-serif italic max-w-4xl mx-auto leading-tight drop-shadow-sm">
                  Happy Valentine's Day to my favourite British girl.
                </h2>
                {/* Elegant Divider */}
                <div className="flex items-center justify-center gap-4 opacity-50 mb-6">
                    <div className="h-px w-12 bg-rose-300"></div>
                    <span className="text-xl text-rose-400">❦</span>
                    <div className="h-px w-12 bg-rose-300"></div>
                </div>
              </div>
              
              <div className="space-y-8 text-lg md:text-xl font-serif text-stone-700 leading-loose text-center max-w-5xl mx-auto px-4">
                <p>
                  I know we live in different worlds and the distance is hard, but I have to admit you've got me thinking about you way more than I planned. Honestly, it’s proper clapped that we’re thousands of miles apart today, especially because you’re proper leng and all I want is to be there with you.
                </p>
                <p>
                  I love our connection, I love how we talk, and most of all, I love you. Even though I can't hold you or be close to you today, I want you to know you're my absolute favourite person to talk to.
                </p>
                <p>
                  Thanks for teaching me your language and for all the laughs. Sending you a big kiss all the way from Ecuador to the UK. xx
                </p>
                
                <div className="pt-10 pb-4">
                  <p className="text-4xl md:text-6xl animate-pulse filter drop-shadow-md">
                    🇪🇨 ❤️ 🇬🇧
                  </p>
                </div>
              </div>

               <div className="w-full flex justify-between items-center mt-12 px-4">
                   <motion.button 
                          onClick={prevPage}
                          whileHover={{ x: -4, color: "#e11d48" }} /* rose-600 */
                          whileTap={{ scale: 0.95 }}
                          className="text-stone-400 hover:text-rose-600 font-serif italic transition-colors flex items-center gap-2 text-lg"
                       >
                          ← Go Back
                   </motion.button>
                   
                   {onClose && (
                         <motion.button
                           onClick={onClose}
                           whileHover={{ scale: 1.05, color: "#e11d48" }}
                           whileTap={{ scale: 0.95 }}
                           className="text-stone-400 hover:text-rose-500 transition-colors text-sm font-serif tracking-widest uppercase border-b border-transparent hover:border-rose-200"
                         >
                           Close Letter
                         </motion.button>
                     )}
               </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>
  );
}
