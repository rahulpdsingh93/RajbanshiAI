import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ImageIcon, Wand2, Download, RefreshCw, Layers, Sliders } from 'lucide-react';
import { cn } from '../lib/utils';

export const ImageGen = () => {
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const generateImage = async () => {
    if (!prompt.trim() || generating) return;
    setGenerating(true);
    try {
      const resp = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const data = await resp.json();
      setResult(data.imageUrl);
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-white tracking-tight">Image Studio</h2>
          <p className="text-slate-400 text-lg">Synthesize high-fidelity AI artwork using neural local nodes.</p>
        </div>
        <div className="flex gap-2 p-1.5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
           <button className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-bold shadow-sm">Generative</button>
           <button className="px-4 py-2 rounded-xl text-slate-500 text-sm font-bold hover:text-slate-300 transition-colors">Visual Search</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Controls */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Concept Blueprint</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A futuristic portrait of a Rajbanshi warrior in neon cyber-armor, highly detailed, 8k resolution, cinematic lighting..."
                className="w-full h-40 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 focus:outline-none focus:border-cyan-500/30 transition-all text-slate-200 resize-none text-sm leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Architectural Style</label>
                 <select className="w-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-cyan-500/30 text-slate-300 text-sm appearance-none">
                   <option>Hyper-Realistic</option>
                   <option>Digital Ether</option>
                   <option>Cyber-Heritage</option>
                   <option>Traditional Canvas</option>
                 </select>
              </div>
              <div className="space-y-3">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Dimensionality</label>
                 <select className="w-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-cyan-500/30 text-slate-300 text-sm appearance-none">
                   <option>1:1 Neural Square</option>
                   <option>16:9 Cinematic</option>
                   <option>9:16 Mobile</option>
                 </select>
              </div>
            </div>

            <button 
              onClick={generateImage}
              disabled={generating || !prompt.trim()}
              className="w-full py-5 rounded-[2rem] bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-black text-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              {generating ? <RefreshCw className="animate-spin" size={24} /> : <Wand2 size={24} />}
              {generating ? 'Processing Latent Space...' : 'Synthesize Vision'}
            </button>
          </div>

          <div className="space-y-4">
             <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Iteration History</h4>
             <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                 <div key={i} className="aspect-square rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-700 hover:text-cyan-400 hover:border-cyan-500/30 transition-all cursor-pointer group">
                   <Layers size={24} className="group-hover:scale-110 transition-transform" />
                 </div>
              ))}
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="relative">
          <div className={cn(
            "aspect-square rounded-[3rem] bg-black/40 backdrop-blur-md border border-white/10 overflow-hidden relative flex items-center justify-center group shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
            generating && "animate-pulse"
          )}>
            {result ? (
              <>
                <img src={result} alt="Generated" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                  <button className="p-5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95 shadow-xl">
                    <Download size={32} />
                  </button>
                  <button className="p-5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95 shadow-xl">
                    <Sliders size={32} />
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center space-y-6">
                <div className="w-24 h-24 rounded-[2rem] bg-white/[0.03] border border-white/10 flex items-center justify-center mx-auto scale-110 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500 shadow-xl">
                  <ImageIcon size={48} className="text-slate-800" />
                </div>
                <div className="space-y-1">
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Waiting for initialization</p>
                  <p className="text-slate-600 text-[10px]">Neural Render Engine V4.2</p>
                </div>
              </div>
            )}
            
            {generating && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center space-y-6">
                 <div className="w-72 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ left: '-100%' }}
                      animate={{ left: '100%' }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-cyan-400 to-indigo-500 shadow-[0_0_15px_#22d3ee]"
                    />
                 </div>
                 <div className="space-y-1 text-center">
                   <p className="text-cyan-400 text-xs font-black animate-pulse uppercase tracking-[0.3em]">Quantum Synthesis</p>
                   <p className="text-slate-500 text-[10px] italic">Accessing GPU clusters...</p>
                 </div>
              </div>
            )}
          </div>
          
          {/* Accent decoration */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-cyan-500/10 blur-3xl rounded-full" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full" />
        </div>
      </div>
    </div>
  );
};
