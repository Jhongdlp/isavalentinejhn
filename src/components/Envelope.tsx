"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Letter } from "./Letter";
import { clsx } from "clsx";

export function Envelope() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullSize, setIsFullSize] = useState(false);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      // Sequence: Open flap (0.6s) -> Slide out (0.8s) -> Expand
      setTimeout(() => setIsFullSize(true), 1200);
    }
  };

  const handleClose = () => {
    setIsFullSize(false);
    setTimeout(() => setIsOpen(false), 500); 
  };

  return (
    <>
      {/* 5. FULL SCREEN LETTER OVERLAY (When expanded) - OUTSIDE limited container */}
      <AnimatePresence>
        {isFullSize && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.5, y: 100 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 100 }}
                transition={{ duration: 0.8, ease: "backOut" }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative w-full max-w-5xl h-full max-h-[85vh] bg-[#fffdf0] shadow-2xl overflow-hidden rounded-lg"
                    onClick={(e) => e.stopPropagation()} 
                >
                    <div className="absolute inset-0 overflow-y-auto custom-scrollbar">
                        <Letter isOpen={true} onClose={handleClose} />
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center justify-center min-h-screen perspective-1000 w-full overflow-hidden">
        {/* Container Size */}
        <div 
          className="relative w-[350px] h-[250px] md:w-[500px] md:h-[350px] group cursor-pointer transition-all duration-500"
          onClick={handleOpen}
        >
          
          {/* ENVELOPE 3D CONTAINER */}
          <div className="relative w-full h-full transition-transform duration-700 transform-style-3d shadow-[0_20px_40px_-5px_rgba(0,0,0,0.2)] rounded-lg group-hover:-translate-y-2 group-hover:shadow-[0_45px_60px_-15px_rgba(244,63,94,0.3)]">
            
            {/* 1. BACK FACE (Inside of the envelope) */}
            <div className="absolute inset-0 bg-[#fff0f5] rounded-lg z-0 border border-rose-100 bg-grain" />

            {/* 2. THE LETTER (Sandwiched between Back and Front) */}
              <motion.div
                  className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-10"
                  initial={{ y: 0, zIndex: 10 }}
                  animate={isOpen ? { y: -200 } : { y: 0 }}
                  transition={{ 
                    delay: isOpen ? 0.4 : 0, 
                    duration: 0.8, 
                    ease: "easeInOut" 
                  }}
              >
                  {/* Folded Paper Preview (Inside) - Hides when full size */}
                  <div 
                    className={clsx(
                      "w-[90%] h-[85%] bg-[#fffdf0] shadow-sm border border-stone-200 transition-opacity duration-500 bg-grain",
                      isFullSize ? "opacity-0" : "opacity-100"
                    )}
                  />
              </motion.div>

             {/* 3. FRONT POCKET (The "V" cut) */}
             <div 
                className="absolute inset-0 z-20 pointer-events-none rounded-lg border-t-0 border-[0.5px] border-rose-300/40" 
                style={{ 
                  clipPath: "polygon(0 0, 50% 45%, 100% 0, 100% 100%, 0 100%)", 
                  background: "linear-gradient(135deg, #fbcfe8 0%, #f472b6 100%)" // rose-200 to rose-400
                  // Or use a solid color with texture if gradient is too much
                }}
             >
                  {/* Texture overlay for front */}
                  <div className="absolute inset-0 bg-grain opacity-50 mix-blend-multiply" />
                  
                  {/* Shadow for depth */}
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/5 to-transparent opacity-30" style={{ clipPath: "polygon(0 0, 50% 45%, 100% 0, 100% 0, 0 0)" }} />
             </div>
             
             {/* 4. TOP FLAP */}
             <motion.div
              className="absolute top-0 left-0 w-full h-1/2 origin-top z-30 drop-shadow-md"
              style={{ 
                clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                background: "linear-gradient(to bottom, #f43f5e, #e11d48)" // rose-500 to rose-600
              }}
              initial={{ rotateX: 0, zIndex: 30 }}
              animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 30 }}
              transition={{ 
                duration: 0.6, 
                ease: "easeInOut",
                delay: isOpen ? 0 : 0.8
              }}
             >
                <div className="absolute inset-0 bg-grain opacity-40 mix-blend-multiply" />
                <div className="w-full h-full bg-gradient-to-b from-white/10 to-black/10" />
             </motion.div>

             {/* WAX SEAL - Realistic Style */}
              <motion.div 
                  className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none"
                  animate={isOpen ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
              >
                  <div className="relative w-14 h-14 md:w-16 md:h-16 flex items-center justify-center">
                       {/* Wax Shape */}
                       <div className="absolute inset-0 bg-gradient-to-br from-red-700 to-rose-900 rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.4),inset_0_-2px_4px_rgba(0,0,0,0.3),inset_0_2px_4px_rgba(255,255,255,0.2)] border border-rose-900/50" />
                       {/* Irregular Edge Effect (Simulated with scaling/border) */}
                       <div className="absolute inset-[-4px] border-4 border-rose-800/80 rounded-full opacity-60 blur-[1px]" />
                       
                       {/* Heart Stamp */}
                       <span className="relative text-rose-200/90 text-2xl font-serif drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">❦</span>
                  </div>
              </motion.div>

          </div>
          
          {!isOpen && (
               <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-20 left-0 right-0 flex flex-col items-center gap-2"
                >
                  <span className="text-rose-400/80 text-[10px] md:text-xs font-serif italic tracking-wider">Tap to open</span>
                  <h3 className="text-rose-800 font-serif text-xl md:text-2xl tracking-[0.2em] uppercase font-medium drop-shadow-sm">
                    Para Isabella
                  </h3>
               </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
