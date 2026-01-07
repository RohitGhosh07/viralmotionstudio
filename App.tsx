
import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TEMPLATES } from './constants';
import { ReelTemplate } from './types';
import ReelPreview from './components/ReelPreview';
import Editor from './components/Editor';
import { FadeUp } from './components/MotionWrapper';

const App: React.FC = () => {
  const [editingTemplate, setEditingTemplate] = useState<ReelTemplate | null>(null);
  const { scrollY } = useScroll();
  
  const heroScale = useTransform(scrollY, [0, 500], [1, 1.2]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-lime-400 selection:text-black">
      
      {/* Floating Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 p-6 md:p-10 flex justify-between items-center mix-blend-difference pointer-events-none">
        <h1 className="text-2xl font-anton tracking-tighter pointer-events-auto cursor-pointer">TYPEVIBES.</h1>
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest pointer-events-auto">
          <a href="#" className="hover:text-lime-400 transition-colors">Templates</a>
          <a href="#" className="hover:text-lime-400 transition-colors">Pricing</a>
          <a href="#" className="hover:text-lime-400 transition-colors">Studio</a>
        </div>
        <button className="bg-white text-black px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-lime-400 transition-colors pointer-events-auto">
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div style={{ scale: heroScale, opacity: heroOpacity }} className="z-10">
          <motion.h2 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-[12rem] font-anton leading-[0.85] tracking-tighter uppercase italic"
          >
            Viral <br />
            <span className="text-outline">Motion</span> <br />
            <span className="text-lime-400">Studio.</span>
          </motion.h2>
          
          <motion.p className="max-w-xl mx-auto mt-8 text-lg md:text-2xl font-medium text-zinc-400 tracking-tight">
            Pro-grade sequence templates with high-octane typography and beat-synced motion. Hard cuts only.
          </motion.p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-black px-12 py-5 rounded-2xl font-black text-xl uppercase tracking-tighter hover:bg-lime-400 transition-all shadow-xl"
            >
              Start Editing
            </button>
          </div>
        </motion.div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full blur-[120px] animate-pulse" />
        </div>
      </section>

      {/* Templates Grid Section */}
      <section id="templates" className="py-24 px-4 md:px-10 max-w-7xl mx-auto">
        <div className="mb-20">
          <FadeUp>
            <h3 className="text-zinc-500 font-bold uppercase tracking-[0.3em] mb-4">Sequence Library</h3>
            <h2 className="text-6xl md:text-8xl font-anton tracking-tighter leading-none italic uppercase mb-4">
              The <span className="text-outline">Templates.</span>
            </h2>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16 items-start">
          {TEMPLATES.map((template, index) => (
            <div key={template.id} className={`${index % 2 !== 0 ? 'lg:mt-32' : ''}`}>
              <FadeUp delay={index * 0.1}>
                <div 
                  className="cursor-pointer group"
                  onClick={() => setEditingTemplate(template)}
                >
                  <ReelPreview template={template} isPlaying={false} currentTime={0} />
                  <div className="mt-8 flex justify-between items-start">
                    <div>
                      <h4 className="text-3xl font-anton tracking-tighter uppercase italic group-hover:text-lime-400 transition-colors">{template.name}</h4>
                      <p className="text-xs text-zinc-500 font-mono mt-1 uppercase">Duration: {template.scenes.reduce((a,b)=>a+b.duration,0)}s</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            </div>
          ))}
        </div>
      </section>

      {/* Editor Modal Overlay */}
      {editingTemplate && (
        <Editor 
          template={editingTemplate} 
          onClose={() => setEditingTemplate(null)} 
        />
      )}

      {/* Footer */}
      <footer className="py-24 border-t border-zinc-900 px-6 md:px-20 text-center">
        <h2 className="text-4xl font-anton uppercase italic mb-6">TYPEVIBES.</h2>
        <p className="text-zinc-500">© 2024 VIRAL MOTION STUDIO. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
};

export default App;
