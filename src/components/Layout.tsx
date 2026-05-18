import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Image as ImageIcon, 
  Video, 
  Music, 
  Code, 
  BookOpen, 
  FileText, 
  LayoutDashboard,
  Settings,
  Menu,
  X,
  Sparkles,
  Search,
  Mic,
  Globe
} from 'lucide-react';
import { cn } from '../lib/utils';

export type View = 'chat' | 'image' | 'video' | 'audio' | 'code' | 'edu' | 'doc' | 'rajbanshi';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
  collapsed?: boolean;
}

const SidebarItem = ({ icon, label, active, onClick, collapsed }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
      active 
        ? "bg-cyan-500/10 text-cyan-400 shadow-[0_0_20px_-5px_rgba(34,211,238,0.3)] border border-cyan-500/20" 
        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
    )}
  >
    <div className={cn("transition-transform duration-300", active && "scale-110")}>
      {icon}
    </div>
    {!collapsed && (
      <span className="font-medium text-sm tracking-wide">{label}</span>
    )}
    {active && !collapsed && (
      <motion.div 
        layoutId="active-pill"
        className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
      />
    )}
  </button>
);

export const Layout = ({ children, currentView, setView }: { children: React.ReactNode, currentView: View, setView: (v: View) => void }) => {
  const [collapsed, setCollapsed] = React.useState(false);

  const menuItems = [
    { id: 'chat', label: 'AI Chat', icon: <MessageSquare size={20} /> },
    { id: 'image', label: 'Image Studio', icon: <ImageIcon size={20} /> },
    { id: 'video', label: 'Video Studio', icon: <Video size={20} /> },
    { id: 'audio', label: 'Audio Intel', icon: <Music size={20} /> },
    { id: 'code', label: 'Coding Lab', icon: <Code size={20} /> },
    { id: 'edu', label: 'Raj Academy', icon: <BookOpen size={20} /> },
    { id: 'doc', label: 'Doc Insight', icon: <FileText size={20} /> },
    { id: 'rajbanshi', label: 'Rajbanshi Core', icon: <Globe size={20} className="text-orange-400" /> },
  ];

  return (
    <div className="flex h-screen bg-[#050508] text-slate-200 overflow-hidden font-sans relative">
      {/* Background Mesh Gradients */}
      <div className="mesh-gradient-1" />
      <div className="mesh-gradient-2" />
      <div className="mesh-gradient-3" />

      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden md:flex flex-col relative z-20 border-r border-white/10 bg-black/40 backdrop-blur-xl transition-all duration-500",
        collapsed ? "w-20" : "w-[240px]"
      )}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
              <span className="font-black text-white text-xs">RAI</span>
            </div>
            {!collapsed && (
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400"
              >
                RajbanshiAI
              </motion.h1>
            )}
          </div>

          <nav className="space-y-1">
            <div className={cn("text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 px-2", collapsed && "text-center")}>
              {collapsed ? "AI" : "Intelligence"}
            </div>
            {menuItems.slice(0, 3).map((item) => (
              <SidebarItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={currentView === item.id}
                onClick={() => setView(item.id as View)}
                collapsed={collapsed}
              />
            ))}

            <div className={cn("text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-6 mb-3 px-2", collapsed && "text-center")}>
              {collapsed ? "CR" : "Creative"}
            </div>
            {menuItems.slice(3, 7).map((item) => (
              <SidebarItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={currentView === item.id}
                onClick={() => setView(item.id as View)}
                collapsed={collapsed}
              />
            ))}

            <div className={cn("text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-6 mb-3 px-2", collapsed && "text-center")}>
              {collapsed ? "HT" : "Heritage"}
            </div>
            <SidebarItem
              icon={menuItems[7].icon}
              label={menuItems[7].label}
              active={currentView === 'rajbanshi'}
              onClick={() => setView('rajbanshi')}
              collapsed={collapsed}
            />
          </nav>
        </div>
        
        <div className="mt-auto p-4">
          <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-indigo-400 uppercase">Offline Mode</span>
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
            </div>
            {!collapsed && <p className="text-[11px] text-slate-400 leading-tight">Quantized Node Active. Llama-3-8B.</p>}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/5 bg-black/20 backdrop-blur-md flex items-center justify-between px-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors md:hidden"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-400 cursor-pointer hover:text-white transition-colors">
              <span>Rajbanshi (Context: Global)</span>
              <X size={12} className="rotate-45" />
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
            <div className="hidden lg:flex gap-4">
              <span className="text-xs text-slate-500 tracking-wider">MODELS: GEMINI 1.5 PRO / FLASH</span>
              <span className="text-xs text-slate-500 italic">Latency: 42ms</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
              <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold">RA</div>
              <span className="text-xs font-medium">Raj User</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </main>

      {/* Right Sidebar */}
      <aside className="hidden xl:flex w-[280px] h-full bg-white/[0.02] backdrop-blur-md border-l border-white/10 flex-col z-10">
        <div className="p-6">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Active AI Agents</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                <Sparkles size={20} className="text-orange-400" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Scholar Agent</div>
                <div className="text-[10px] text-slate-500">Researching Culture</div>
              </div>
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Code size={20} className="text-purple-400" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Dev Assistant</div>
                <div className="text-[10px] text-slate-500">Idle</div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Recent Archives</h3>
            <div className="space-y-4">
              <div className="group cursor-pointer">
                <div className="text-xs font-medium text-slate-300 group-hover:text-cyan-400 transition-colors">Rajbanshi Folklore.pdf</div>
                <div className="text-[10px] text-slate-500 mt-1">Synced • 2h ago</div>
              </div>
              <div className="group cursor-pointer">
                <div className="text-xs font-medium text-slate-300 group-hover:text-cyan-400 transition-colors">Neural Translation Map</div>
                <div className="text-[10px] text-slate-500 mt-1">V2.4 • Active</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-auto p-6 border-t border-white/5">
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-4">
            <span>Neural Load</span>
            <span>22% CPU</span>
          </div>
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="w-[22%] h-full bg-cyan-400"></div>
          </div>
        </div>
      </aside>
    </div>
  );
};
