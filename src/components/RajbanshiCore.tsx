import React from 'react';
import { motion } from 'motion/react';
import { Globe, Book, Landmark, Heart, Languages, Music, Calendar, Archive } from 'lucide-react';

const Card = ({ icon, title, desc, children }: { icon: React.ReactNode, title: string, desc: string, children?: React.ReactNode }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all group cursor-pointer"
  >
    <div className="flex items-start justify-between mb-4">
      <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <Landmark size={20} className="text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-sm text-slate-400 mb-4">{desc}</p>
    {children}
  </motion.div>
);

export const RajbanshiCore = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 className="text-5xl font-black tracking-tight text-white flex items-center gap-4">
          <Globe className="text-amber-500" size={48} />
          Rajbanshi Heritage Core
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl">
          Preserving and promoting the rich cultural legacy of the Rajbanshi community through next-gen AI assistance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card 
          icon={<Languages size={24} />}
          title="Dialect Translator"
          desc="Neural translation between Rajbanshi (Surjapuri/Rangpuri dialects) and 100+ global languages."
        >
          <div className="flex gap-2">
            <span className="text-[10px] uppercase tracking-widest font-bold bg-amber-500/20 text-amber-500 px-2 py-1 rounded">Real-time</span>
            <span className="text-[10px] uppercase tracking-widest font-bold bg-blue-500/20 text-blue-500 px-2 py-1 rounded">Audio Support</span>
          </div>
        </Card>

        <Card 
          icon={<Book size={24} />}
          title="Digital Dictionary"
          desc="Comprehensive archive of Rajbanshi vocabulary, idioms, and linguistic nuances with etymology."
        />

        <Card 
          icon={<Heart size={24} />}
          title="Cultural Rituals"
          desc="Step-by-step guidance and historical context for Rajbanshi festivals like Sirua, Besu, and marriages."
        />

        <Card 
          icon={<Landmark size={24} />}
          title="History & Archive"
          desc="Digitized records of the Kamata-Koch Kingdom, genealogy tracking, and migration history."
        />

        <Card 
          icon={<Music size={24} />}
          title="Folk Arts"
          desc="Interactive gallery of Rajbanshi folk music (Bhawaiya), dance forms, and traditional attire."
        />

        <Card 
          icon={<Calendar size={24} />}
          title="Lunar System"
          desc="Traditional Rajbanshi calendar integration with automated festival reminders and auspicious dates."
        />
      </div>

      <div className="bg-gradient-to-br from-amber-900/20 to-orange-950/20 border border-amber-500/20 rounded-[3rem] p-12 relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl font-bold text-white">Community Knowledge Share</h2>
          <p className="text-slate-300 max-w-2xl leading-relaxed">
            RajbanshiAI evolves with the community. Contribute folk stories, traditional recipes, 
            or linguistic variations to help preserve our collective heritage for future generations.
          </p>
          <button className="px-8 py-4 bg-amber-500 text-black font-bold rounded-2xl hover:bg-amber-400 transition-all flex items-center gap-3">
            <Archive size={20} />
            Access Shared Archive
          </button>
        </div>
        <div className="absolute right-[-5%] bottom-[-10%] opacity-10 pointer-events-none">
          <Globe size={400} />
        </div>
      </div>
    </div>
  );
};
