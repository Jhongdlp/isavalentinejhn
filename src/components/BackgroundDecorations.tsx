"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function RandomHeart({ id }: { id: number }) {
  const randomX = Math.random() * 100; // 0-100%
  const randomDelay = Math.random() * 10; // 0-10s
  const randomDuration = 15 + Math.random() * 15; // 15-30s
  const randomSize = 10 + Math.random() * 30; // 10-40px

  return (
    <motion.div
        className="absolute bottom-0 text-white/20 pointer-events-none blur-[1px]"
        style={{ left: `${randomX}%` }}
        initial={{ y: 0, opacity: 0, scale: 0 }}
        animate={{ 
            y: "-120vh", 
            opacity: [0, 0.6, 0], 
            scale: [0, 1, 0.5],
            x: [0, Math.random() * 50 - 25, 0],
            rotate: [0, Math.random() * 360]
        }}
        transition={{ 
            duration: randomDuration, 
            delay: randomDelay, 
            repeat: Infinity, 
            ease: "linear" 
        }}
    >
        <svg
            width={randomSize}
            height={randomSize}
            viewBox="0 0 24 24"
            fill="currentColor"
        >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
    </motion.div>
  );
}

function Bokeh({ id }: { id: number }) {
    const randomX = Math.random() * 100;
    const randomY = Math.random() * 100;
    const randomDelay = Math.random() * 5;
    const size = Math.random() * 100 + 50; // Large bokeh lights
    
    return (
        <motion.div
            className="absolute bg-gradient-to-br from-white/10 to-transparent rounded-full pointer-events-none blur-3xl mix-blend-overlay"
            style={{ 
                left: `${randomX}%`, 
                top: `${randomY}%`,
                width: size,
                height: size,
            }}
            animate={{ 
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.3, 1],
                x: [0, 30, 0],
                y: [0, -30, 0]
            }}
            transition={{
                duration: 10 + Math.random() * 10,
                delay: randomDelay,
                repeat: Infinity,
                ease: "easeInOut"
            }}
        />
    )
}

export function BackgroundDecorations() {
    const [hearts, setHearts] = useState<number[]>([]);
    const [bokehs, setBokehs] = useState<number[]>([]);

    useEffect(() => {
        setHearts(Array.from({ length: 15 }, (_, i) => i));
        setBokehs(Array.from({ length: 12 }, (_, i) => i));
    }, []);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
             {/* Gradient Overlay for warmth */}
             <div className="absolute inset-0 bg-gradient-to-t from-rose-100/30 via-transparent to-white/10" />
             
             {bokehs.map(i => <Bokeh key={i} id={i} />)}
             {hearts.map(i => <RandomHeart key={i} id={i} />)}
        </div>
    );
}
