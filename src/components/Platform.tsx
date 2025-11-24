import { Compass, Activity, Users, Box, Layers, MonitorPlay, Database } from 'lucide-react';

export default function Platform() {
  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-blue-900/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white bg-black/50 inline-block px-4 backdrop-blur-sm">
            The ENViSiON XR Platform
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 text-2xl font-light">
             {/* Pills */}
             <span className="px-4 py-1 glass-card rounded-full text-blue-300 border-blue-500/20 text-sm uppercase tracking-widest">Immersive</span>
             <span className="px-4 py-1 glass-card rounded-full text-blue-400 border-blue-500/30 text-sm uppercase tracking-widest">Interactive</span>
             <span className="px-4 py-1 glass-card rounded-full text-blue-500 border-blue-500/40 text-sm uppercase tracking-widest">Intelligent</span>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-6 mb-20">
          
          {/* Main Feature: Simulators */}
          <div className="reveal col-span-1 md:col-span-2 md:row-span-2 glass-card p-8 rounded-3xl hover:bg-white/10 transition-all duration-300 flex flex-col justify-between group">
             <div>
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-900/20 group-hover:scale-110 transition-transform">
                   <MonitorPlay className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Immersive XR Simulators</h3>
                <p className="text-gray-400 leading-relaxed">SOP-linked scenario training with millimeter accuracy. Replicate real-world physics and equipment behavior.</p>
             </div>
             <div className="mt-8 h-32 bg-blue-900/20 rounded-xl border border-blue-500/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-500/40 font-mono text-sm">SIMULATION_ACTIVE</div>
             </div>
          </div>

          {/* AI Analytics */}
          <div className="reveal delay-100 col-span-1 md:col-span-2 md:row-span-1 glass-card p-8 rounded-3xl hover:bg-white/10 transition-all duration-300 flex items-center gap-6 group">
             <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Activity className="w-6 h-6 text-blue-400" />
             </div>
             <div>
                <h3 className="text-xl font-bold text-white mb-1">AI Analytics Engine</h3>
                <p className="text-sm text-gray-400">Descriptive → Prescriptive performance insights.</p>
             </div>
          </div>

          {/* Digital Twin */}
          <div className="reveal delay-200 col-span-1 md:col-span-1 md:row-span-2 glass-card p-6 rounded-3xl hover:bg-white/10 transition-all duration-300 flex flex-col group">
             <div className="mb-auto">
                <Layers className="w-8 h-8 text-blue-500 mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">Digital Twin</h3>
                <p className="text-xs text-gray-400">Real-equipment data integration.</p>
             </div>
             <div className="mt-4 w-full h-24 bg-gradient-to-b from-blue-500/10 to-transparent rounded-lg"></div>
          </div>

          {/* MR Collab */}
          <div className="reveal delay-300 col-span-1 md:col-span-1 md:row-span-2 glass-card p-6 rounded-3xl hover:bg-white/10 transition-all duration-300 flex flex-col group">
             <div className="mb-auto">
                <Users className="w-8 h-8 text-blue-400 mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">MR Collaboration</h3>
                <p className="text-xs text-gray-400">Multi-user shared spatial contexts.</p>
             </div>
             <div className="mt-4 flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-800 border-2 border-black"></div>
                <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-black"></div>
                <div className="w-8 h-8 rounded-full bg-blue-400 border-2 border-black"></div>
             </div>
          </div>

          {/* Virtual Prototyping (Bottom Wide) */}
          <div className="reveal delay-400 col-span-1 md:col-span-2 md:row-span-1 glass-card p-6 rounded-3xl hover:bg-white/10 transition-all duration-300 flex items-center justify-between group">
             <div>
                <h3 className="text-lg font-bold text-white mb-1">Virtual Prototyping (RT3D)</h3>
                <p className="text-sm text-gray-400">Design & test without physical builds.</p>
             </div>
             <Box className="w-10 h-10 text-blue-500 opacity-50 group-hover:opacity-100 transition-opacity" />
          </div>

        </div>

        <div className="reveal delay-200 text-center">
          <button className="group px-8 py-4 glass-card text-blue-300 hover:text-white rounded-xl font-medium transition-all duration-300 flex items-center gap-3 mx-auto hover:bg-blue-600/20">
            <Compass className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
            Explore All Modules
          </button>
        </div>
      </div>
    </section>
  );
}
