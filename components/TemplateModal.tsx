
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReelTemplate } from '../types';
import ReelPreview from './ReelPreview';

interface TemplateModalProps {
  template: ReelTemplate | null;
  onClose: () => void;
}

const TemplateModal: React.FC<TemplateModalProps> = ({ template, onClose }) => {
  if (!template) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-xl"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-zinc-900 border border-zinc-800 w-full max-w-5xl rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        >
          {/* Left: Reel Preview */}
          <div className="w-full md:w-1/2 p-6 md:p-10 flex items-center justify-center bg-zinc-950">
            <div className="w-full max-w-[320px]">
               <ReelPreview template={template} isDetailed />
            </div>
          </div>

          {/* Right: Info */}
          <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
            <button 
              onClick={onClose}
              className="absolute top-6 right-8 text-zinc-500 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="mb-2 flex gap-2">
              {template.moods.map((m) => (
                <span key={m} className="text-xs uppercase tracking-widest font-bold px-2 py-1 rounded bg-zinc-800 text-zinc-400">
                  {m}
                </span>
              ))}
            </div>

            <h2 className="text-5xl font-anton tracking-tighter mb-4 italic" style={{ color: template.accentColor }}>
              {template.name}
            </h2>

            <div className="space-y-8">
              <section>
                <h3 className="text-zinc-500 uppercase text-xs font-bold tracking-widest mb-3">Typography Breakdown</h3>
                <p className="text-2xl font-bold">{template.style}</p>
                <p className="text-sm text-zinc-400 mt-1">Font family: <span className="text-zinc-200">{template.fontClass}</span></p>
              </section>

              <section>
                <h3 className="text-zinc-500 uppercase text-xs font-bold tracking-widest mb-3">Animation Steps</h3>
                <div className="space-y-2">
                  {template.animationSteps.map((step, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-zinc-800 pb-2">
                      <span className="text-lg">{step.label}</span>
                      <span className="font-mono text-zinc-500 text-sm">{step.timing}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-zinc-800/50 p-6 rounded-2xl border-l-4" style={{ borderColor: template.accentColor }}>
                <h3 className="text-zinc-200 uppercase text-xs font-bold tracking-widest mb-2 flex items-center gap-2">
                  <span className="p-1 rounded bg-white text-black text-[10px]">PRO TIP</span>
                  How This Goes Viral
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed italic">
                  "{template.viralitySecret}"
                </p>
              </section>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  className="flex-1 py-4 rounded-xl font-bold text-lg transition-transform hover:scale-[1.02] active:scale-95 text-black"
                  style={{ backgroundColor: template.accentColor }}
                >
                  Download Template
                </button>
                <button className="flex-1 py-4 rounded-xl font-bold text-lg border-2 border-zinc-800 hover:bg-zinc-800 transition-colors">
                  Save to Reels
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TemplateModal;
