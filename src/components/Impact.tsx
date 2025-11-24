import { BarChart3, Calculator } from 'lucide-react';

export default function Impact() {
  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>

      {/* Ambient Glow */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <div className="flex items-center justify-center gap-5 mb-8 flex-wrap">
            <div className="p-4 glass-card rounded-full bg-black/50 backdrop-blur-md">
              <BarChart3 className="w-8 h-8 text-blue-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white bg-black/50 inline-block px-4 backdrop-blur-sm">
              Measure Every Motion.
            </h2>
          </div>
          <p className="text-3xl md:text-4xl font-light text-blue-500 text-glow opacity-90 bg-black/50 inline-block px-4 backdrop-blur-sm">
            Monetize Every Minute.
          </p>
        </div>

        <div className="reveal delay-100 mb-20 p-12 glass-card-dark rounded-3xl border border-white/10 shadow-glow relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none"></div>
          
          <p className="text-lg text-gray-300 leading-relaxed text-center mb-12 max-w-3xl mx-auto font-light relative z-10">
            Quantify how XR training reduces ramp-up time, improves safety, and boosts ROI.
            Use our ROI Calculator to see the tangible impact of spatial intelligence on your operations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <div className="glass-card p-8 rounded-2xl text-center hover:border-blue-500/50 transition-all duration-300 group">
              <p className="text-6xl font-bold text-blue-500 mb-4 group-hover:scale-110 transition-transform duration-300">60%</p>
              <p className="text-gray-400 text-sm uppercase tracking-wide group-hover:text-white font-medium">Reduction in Training Time</p>
            </div>
            <div className="glass-card p-8 rounded-2xl text-center hover:border-blue-500/50 transition-all duration-300 group">
              <p className="text-6xl font-bold text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">85%</p>
              <p className="text-gray-400 text-sm uppercase tracking-wide group-hover:text-white font-medium">Decrease in Safety Incidents</p>
            </div>
            <div className="glass-card p-8 rounded-2xl text-center hover:border-blue-500/50 transition-all duration-300 group">
              <p className="text-6xl font-bold text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-300">3.5x</p>
              <p className="text-gray-400 text-sm uppercase tracking-wide group-hover:text-white font-medium">ROI in First Year</p>
            </div>
          </div>
        </div>

        <div className="reveal delay-200 relative p-12 glass-card rounded-2xl overflow-hidden text-center group hover:border-blue-500/30 transition-colors duration-500">
          <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-blue-300 transition-colors">Calculate Your Savings</h3>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto font-light">
            See exactly how much time and money your organization can save with ENViSiON XR Labs.
          </p>
          <button className="group px-8 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-500 transition-all duration-300 flex items-center gap-3 mx-auto shadow-lg transform hover:scale-105">
            <Calculator className="w-5 h-5 group-hover:animate-pulse" />
            Calculate My ROI
          </button>
        </div>
      </div>
    </section>
  );
}
