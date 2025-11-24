import { AlertTriangle, Search } from 'lucide-react';

export default function Problem() {
  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 right-[-10%] w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="reveal flex items-center justify-center gap-5 mb-10">
          <div className="p-4 glass-card rounded-full bg-black/50 backdrop-blur-md">
            <AlertTriangle className="w-10 h-10 text-blue-500 animate-pulse-slow" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight bg-black/50 inline-block px-4 backdrop-blur-sm">
            $366B Lost Every Year
          </h2>
        </div>

        <p className="reveal delay-100 text-2xl text-blue-400 text-center mb-20 font-medium text-glow bg-black/50 inline-block w-full backdrop-blur-sm py-2">
          to Training Inefficiency.
        </p>

        <div className="reveal delay-200 space-y-8 mb-20">
          <div className="glass-card-dark p-10 rounded-3xl border border-white/10">
            <p className="text-xl text-gray-200 leading-relaxed mb-12 text-center max-w-3xl mx-auto font-light">
              Industrial training still relies on classroom slides and on-the-job trial and error — costing enterprises billions in accidents and downtime.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="glass-card p-8 rounded-2xl text-center hover:border-blue-500/40 transition-colors duration-300">
                <p className="text-5xl font-bold text-blue-500 mb-3">73%</p>
                <p className="text-blue-100/80 text-base font-medium">of industrial workers will require upskilling by 2027</p>
              </div>
              <div className="glass-card p-8 rounded-2xl text-center hover:border-blue-500/40 transition-colors duration-300">
                <p className="text-5xl font-bold text-blue-500 mb-3">$200B</p>
                <p className="text-blue-100/80 text-base font-medium">MENA mega-projects intensify the skills gap</p>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal delay-300 text-center p-12 border-t border-white/5">
          <p className="text-2xl font-light text-white mb-8">
            What if your team could train inside a living, interactive simulation?
          </p>
          <button className="group px-8 py-4 glass-card text-blue-100 hover:text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 mx-auto hover:bg-blue-600/20">
            <Search className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
            See the Difference
          </button>
        </div>
      </div>
    </section>
  );
}
