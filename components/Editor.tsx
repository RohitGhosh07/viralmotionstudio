
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReelTemplate, Scene } from '../types';
import ReelPreview from './ReelPreview';

interface EditorProps {
  template: ReelTemplate;
  onClose: () => void;
}

const Editor: React.FC<EditorProps> = ({ template: initialTemplate, onClose }) => {
  const [template, setTemplate] = useState<ReelTemplate>(initialTemplate);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const totalDuration = template.scenes.reduce((acc, s) => acc + s.duration, 0);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      audioRef.current?.play();
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= totalDuration) {
            audioRef.current!.currentTime = 0;
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    } else {
      audioRef.current?.pause();
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalDuration]);

  const handleTextChange = (id: string, newText: string) => {
    setTemplate(prev => ({
      ...prev,
      scenes: prev.scenes.map(s => s.id === id ? { ...s, text: newText } : s)
    }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col h-screen"
    >
      <audio ref={audioRef} src={template.audioUrl} loop />

      {/* Header */}
      <header className="p-6 border-b border-zinc-900 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h2 className="text-xl font-anton italic tracking-tighter text-zinc-400">
            EDITING: <span className="text-white">{template.name}</span>
          </h2>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 bg-zinc-800 rounded-full font-bold text-sm hover:bg-zinc-700">Save Draft</button>
          <button className="px-6 py-2 bg-lime-400 text-black rounded-full font-bold text-sm hover:scale-105 transition-transform">Export 4K</button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left: Preview Panel */}
        <div className="w-full md:w-[45%] p-8 flex items-center justify-center bg-[#050505]">
          <div className="w-full max-w-[340px]">
            <ReelPreview 
              template={template} 
              isPlaying={isPlaying} 
              currentTime={currentTime} 
              isEditor 
            />
            
            {/* Playback Controls */}
            <div className="mt-8 flex items-center justify-center gap-6">
              <button 
                onClick={() => {
                  setCurrentTime(0);
                  if (audioRef.current) audioRef.current.currentTime = 0;
                }}
                className="p-3 bg-zinc-900 rounded-full hover:bg-zinc-800"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.334 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" />
                </svg>
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl"
              >
                {isPlaying ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
              <div className="text-sm font-mono text-zinc-500 w-16">
                {currentTime.toFixed(1)}s / {totalDuration.toFixed(1)}s
              </div>
            </div>
          </div>
        </div>

        {/* Right: Scene Editor Panel */}
        <div className="w-full md:w-[55%] bg-zinc-950 border-l border-zinc-900 p-10 overflow-y-auto">
          <div className="max-w-xl mx-auto space-y-12">
            
            <section>
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-6">Sequence Scenes</h3>
              <div className="space-y-4">
                {template.scenes.map((scene, idx) => {
                  const isActive = currentTime >= scene.startTime && currentTime < (scene.startTime + scene.duration);
                  return (
                    <div 
                      key={scene.id}
                      className={`group p-6 rounded-2xl border-2 transition-all duration-300 ${isActive ? 'border-lime-400 bg-zinc-900' : 'border-zinc-900 hover:border-zinc-700'}`}
                    >
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-mono font-bold text-zinc-600">SCENE 0{idx+1} — {scene.startTime}s</span>
                        {isActive && <span className="bg-lime-400 text-black px-2 py-0.5 rounded text-[10px] font-black uppercase">Active</span>}
                      </div>
                      <textarea
                        value={scene.text}
                        onChange={(e) => handleTextChange(scene.id, e.target.value)}
                        className="w-full bg-transparent text-2xl font-bold uppercase tracking-tighter resize-none border-none focus:ring-0 p-0 overflow-hidden"
                        rows={1}
                        style={{ height: 'auto', color: isActive ? '#fff' : '#52525b' }}
                      />
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400 mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Editor Tips
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed italic">
                "{template.viralitySecret}"
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Timeline Bottom Bar */}
      <div className="h-24 bg-[#050505] border-t border-zinc-900 p-4 flex items-center gap-4">
        <div className="w-16 text-center font-mono text-[10px] text-zinc-600 uppercase">Timeline</div>
        <div className="flex-1 relative h-12 bg-zinc-900/50 rounded-lg overflow-hidden flex border border-zinc-800">
          {template.scenes.map((scene, i) => (
            <div 
              key={scene.id} 
              className="h-full border-r border-zinc-800/50 flex items-center justify-center text-[10px] font-mono text-zinc-700"
              style={{ width: `${(scene.duration / totalDuration) * 100}%` }}
            >
              SC{i+1}
            </div>
          ))}
          {/* Playhead */}
          <motion.div 
            className="absolute top-0 bottom-0 w-0.5 bg-lime-400 z-10"
            style={{ left: `${(currentTime / totalDuration) * 100}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Editor;
