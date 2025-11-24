import { Building2, Factory, Droplet, HeartPulse, Shield, Truck, Construction, Ruler } from 'lucide-react';

export default function Industries() {
  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>
      
      {/* Ambient Glows */}
      <div className="absolute top-0 left-0 w-full h-full bg-blue-900/5 pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white bg-black/50 inline-block px-4 backdrop-blur-sm">
            Built for Every Industry
          </h2>
          <p className="text-2xl font-light text-blue-400 bg-black/50 inline-block px-4 backdrop-blur-sm">
            Designed for Transformation.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-6 mb-20">
          {/* Large Item 1: Construction */}
          <div className="reveal col-span-1 md:col-span-4 md:row-span-1 glass-card group relative p-8 rounded-2xl hover:border-blue-500/40 transition-all duration-300 hover:shadow-glow">
             <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                <Building2 className="w-32 h-32 text-blue-500" />
             </div>
             <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="mb-4 p-3 bg-white/5 rounded-xl w-fit border border-white/10">
                  <Construction className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Construction & Infrastructure</h3>
                  <p className="text-gray-400 max-w-md font-light">Safety compliance, equipment installation, and complex operational procedures simulated with millimeter accuracy.</p>
                </div>
             </div>
          </div>

          {/* Tall Item: Oil & Gas */}
          <div className="reveal delay-100 col-span-1 md:col-span-2 md:row-span-2 glass-card group relative p-8 rounded-2xl hover:border-blue-500/40 transition-all duration-300 hover:shadow-glow flex flex-col">
             <div className="absolute bottom-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                <Droplet className="w-40 h-40 text-blue-500" />
             </div>
             <div className="mb-auto p-3 bg-white/5 rounded-xl w-fit border border-white/10">
               <Factory className="w-8 h-8 text-blue-400" />
             </div>
             <div className="mt-10">
               <h3 className="text-2xl font-bold text-white mb-2">Oil, Gas & Energy</h3>
               <p className="text-gray-400 font-light mb-4">High-risk shutdown simulations and emergency response training.</p>
               <ul className="space-y-2 text-sm text-blue-200/60">
                 <li>• Offshore Rig Safety</li>
                 <li>• Hazard Recognition</li>
                 <li>• Pipeline Maintenance</li>
               </ul>
             </div>
          </div>

          {/* Medium Item: Manufacturing */}
          <div className="reveal delay-200 col-span-1 md:col-span-2 glass-card group p-6 rounded-2xl hover:border-blue-500/40 transition-all duration-300">
             <div className="flex items-center gap-4 mb-4">
                <div className="p-2 bg-white/5 rounded-lg">
                   <Ruler className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Manufacturing</h3>
             </div>
             <p className="text-gray-400 text-sm font-light">Assembly line optimization and machine operation training.</p>
          </div>

          {/* Medium Item: Healthcare */}
          <div className="reveal delay-300 col-span-1 md:col-span-2 glass-card group p-6 rounded-2xl hover:border-blue-500/40 transition-all duration-300">
             <div className="flex items-center gap-4 mb-4">
                <div className="p-2 bg-white/5 rounded-lg">
                   <HeartPulse className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Healthcare</h3>
             </div>
             <p className="text-gray-400 text-sm font-light">Surgical procedure simulation and patient care scenarios.</p>
          </div>
        </div>

        {/* Secondary Row for remaining */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
           <div className="reveal delay-100 glass-card p-6 rounded-2xl hover:border-blue-500/40 transition-all duration-300 flex items-center gap-4">
              <Shield className="w-8 h-8 text-blue-500" />
              <div>
                 <h3 className="text-lg font-bold text-white">Defense</h3>
                 <p className="text-sm text-gray-400">Tactical simulation</p>
              </div>
           </div>
           <div className="reveal delay-200 glass-card p-6 rounded-2xl hover:border-blue-500/40 transition-all duration-300 flex items-center gap-4">
              <Truck className="w-8 h-8 text-blue-500" />
              <div>
                 <h3 className="text-lg font-bold text-white">Logistics</h3>
                 <p className="text-sm text-gray-400">Supply chain ops</p>
              </div>
           </div>
           <div className="reveal delay-300 glass-card-dark border border-white/10 p-6 rounded-2xl flex items-center justify-center text-blue-200/60 text-sm uppercase tracking-widest">
              + Your Industry
           </div>
        </div>
      </div>
    </section>
  );
}
