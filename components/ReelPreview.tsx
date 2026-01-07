
import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReelTemplate, Scene } from '../types';

interface ReelPreviewProps {
  template: ReelTemplate;
  isPlaying: boolean;
  currentTime: number;
  onEditScene?: (sceneId: string, newText: string) => void;
  isEditor?: boolean;
}

const ReelPreview: React.FC<ReelPreviewProps> = ({ 
  template, 
  isPlaying, 
  currentTime,
  isEditor = false 
}) => {
  const currentScene = template.scenes.find(
    s => currentTime >= s.startTime && currentTime < (s.startTime + s.duration)
  ) || template.scenes[0];

  const getVariant = (variant?: string) => {
    switch(variant || template.id) {
      case 'glitch': return {
        initial: { scale: 1.1, opacity: 0, x: -10, filter: 'hue-rotate(90deg) blur(5px)' },
        animate: { 
          scale: [1.1, 1, 1.05, 1],
          opacity: 1, 
          x: [10, -5, 5, 0],
          filter: 'hue-rotate(0deg) blur(0px)' 
        },
        exit: { opacity: 0, x: 20 }
      };
      case 'impact': return {
        initial: { scale: 0.5, opacity: 0, rotate: -5 },
        animate: { 
          scale: [0.5, 1.3, 1], 
          opacity: 1, 
          rotate: 0 
        },
        exit: { scale: 2, opacity: 0 },
        transition: { type: 'spring', stiffness: 400, damping: 20 }
      };
      case 'zoom': return {
        initial: { scale: 1.5, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0.8, opacity: 0 },
        transition: { duration: 0.4 }
      };
      case 'slide': return {
        initial: { x: '100%', opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: '-100%', opacity: 0 },
        transition: { type: 'spring', stiffness: 300, damping: 30 }
      };
      case 'hype-beast': return {
        initial: { scale: 1.5, opacity: 0, filter: 'blur(10px)' },
        animate: { scale: 1, opacity: 1, filter: 'blur(0px)' },
        exit: { scale: 0.8, opacity: 0 }
      };
      case 'main-character': return {
        initial: { y: 20, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: -20, opacity: 0 }
      };
      default: return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 }
      };
    }
  };

  return (
    <div className={`relative aspect-[9/16] w-full overflow-hidden bg-black rounded-[2rem] shadow-2xl ${isEditor ? 'border-4 border-zinc-800' : 'border border-zinc-800'}`}>
      {/* Viewfinder Overlays */}
      <div className="absolute inset-0 z-40 pointer-events-none p-6 flex flex-col justify-between opacity-60">
        <div className="flex justify-between items-start">
          <div className="flex gap-2">
            <div className="bg-red-600 w-3 h-3 rounded-full animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest font-bold">REC 4K 60FPS</span>
          </div>
          <span className="text-[10px] font-mono font-bold">STNDBY</span>
        </div>
        <div className="flex justify-center">
            <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center">
                <div className="w-1 h-1 bg-white/40 rounded-full" />
            </div>
        </div>
        <div className="flex justify-between items-end">
          <span className="text-[10px] font-mono">ISO {800 + Math.floor(currentTime * 10)}</span>
          <span className="text-[10px] font-mono">1/125s</span>
        </div>
      </div>

      {/* Video Background Layer */}
      <video 
        src={template.bgVideoUrl}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale contrast-125"
      />
      
      {/* Dynamic Image Layer */}
      <AnimatePresence mode="wait">
        {currentScene.imageUrl && (
          <motion.img
            key={`img-${currentScene.id}`}
            src={currentScene.imageUrl}
            {...getVariant(currentScene.animationVariant)}
            className="absolute inset-0 w-full h-full object-cover z-10 opacity-60 mix-blend-screen"
          />
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80 z-20" />

      {/* Kinetic Typography Layer */}
      <div className="relative z-30 w-full h-full flex items-center justify-center p-8 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            {...getVariant(currentScene.animationVariant)}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className={`${template.fontClass} ${template.id === 'hype-beast' || template.id === 'cyber-drift' ? 'italic' : ''}`}
          >
            <h3 
              className={`
                uppercase font-black leading-none tracking-tighter
                ${template.id === 'hype-beast' ? 'text-7xl drop-shadow-[0_0_20px_rgba(255,0,60,0.5)]' : ''}
                ${template.id === 'cyber-drift' ? 'text-6xl drop-shadow-[0_0_15px_rgba(34,211,238,0.7)]' : ''}
                ${template.id === 'anime-speed' ? 'text-8xl drop-shadow-[4px_4px_0_#000]' : ''}
                ${template.id === 'main-character' ? 'text-4xl italic tracking-normal' : 'text-5xl'}
                ${template.id === 'pov-rant' ? 'text-3xl bg-white text-black px-4 py-2 rounded-lg inline-block' : ''}
              `}
              style={{ color: template.id === 'pov-rant' ? '#000' : (template.accentColor || '#fff') }}
            >
              {currentScene.text}
            </h3>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* High-Speed Flash Overlay */}
      <AnimatePresence>
        {isPlaying && (currentTime % 0.8 < 0.1) && (
          <motion.div 
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 0 }}
            className="absolute inset-0 bg-white z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      {!isEditor && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-800 z-50">
          <motion.div 
            className="h-full bg-white"
            style={{ width: `${(currentTime / 8) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
};

export default ReelPreview;
