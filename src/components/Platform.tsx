import { Compass } from 'lucide-react';

export default function Platform() {
  const modules = [
    { name: 'Immersive XR Simulators', purpose: 'SOP-linked scenario training with millimeter accuracy' },
    { name: 'AI Analytics Engine', purpose: 'Descriptive → Prescriptive performance insights' },
    { name: '2-Way AI Interaction', purpose: 'Instant feedback with real-time error tracking' },
    { name: 'Digital Twin Integration', purpose: 'Real-equipment data for true-to-life simulation' },
    { name: 'Virtual Prototyping (RT3D)', purpose: 'Design, simulate & test without physical builds' },
    { name: 'MR Collaboration', purpose: 'Mixed Reality Multi-user training in shared spatial contexts' },
    { name: 'AI Performance Dashboard', purpose: 'Measure competence & track improvement' }
  ];

  return (
    <section className="relative py-32 px-6 bg-black overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            The ENViSiON XR Platform
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 text-2xl font-light">
            <span className="px-4 py-1 glass-card rounded-full text-blue-300 border-blue-500/20 text-sm uppercase tracking-widest">Immersive</span>
            <span className="hidden md:block text-gray-700 text-sm">•</span>
            <span className="px-4 py-1 glass-card rounded-full text-blue-400 border-blue-500/30 text-sm uppercase tracking-widest">Interactive</span>
            <span className="hidden md:block text-gray-700 text-sm">•</span>
            <span className="px-4 py-1 glass-card rounded-full text-blue-500 border-blue-500/40 text-sm uppercase tracking-widest">Intelligent</span>
          </div>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto font-light">
            Each module combines AI, XR, and real-world physics to deliver training with precision and context.
            Digital Twins and AI analytics work together to turn every training session into a data-driven learning loop.
          </p>
        </div>

        <div className="reveal delay-100 mb-20">
          <div className="space-y-4">
            {modules.map((module, index) => (
              <div
                key={index}
                className="glass-card group relative p-6 rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                <div className="relative flex flex-col md:flex-row md:items-center gap-6 z-10">
                  <div className="flex items-center gap-4 md:w-1/3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_theme('colors.blue.500')] animate-pulse-slow"></div>
                    <h4 className="text-lg font-medium text-white group-hover:text-blue-300 transition-colors">{module.name}</h4>
                  </div>
                  <div className="md:w-2/3 pl-6 md:pl-0 border-l md:border-l-0 border-white/10">
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors text-base font-light">{module.purpose}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal delay-200 text-center">
          <button className="group px-8 py-4 glass-card text-blue-300 hover:text-white rounded-xl font-medium transition-all duration-300 flex items-center gap-3 mx-auto hover:bg-blue-600/20">
            <Compass className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
            Explore the Modules
          </button>
        </div>
      </div>
    </section>
  );
}
