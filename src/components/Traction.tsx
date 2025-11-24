import { Rocket, CheckCircle2 } from 'lucide-react';

export default function Traction() {
  const milestones = [
    'Deployed XR modules for heavy industry training & onboarding',
    'Pilots underway with UAE manufacturing and EPC leaders',
    'Interest secured from defense and oil & gas in KSA and Oman',
    'Fully aligned with Vision 2030 and Operation 300bn'
  ];

  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="p-3 glass-card rounded-full bg-black/50 backdrop-blur-md">
              <Rocket className="w-8 h-8 text-blue-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white bg-black/50 inline-block px-4 backdrop-blur-sm">
              Traction & Roadmap
            </h2>
          </div>
          <p className="text-2xl font-light text-blue-200/80 bg-black/50 inline-block px-4 backdrop-blur-sm">
            From Prototype to Pilot to Production.
          </p>
        </div>

        <div className="reveal delay-100 mb-20 space-y-4">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className="glass-card group p-6 rounded-xl hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-5">
                <CheckCircle2 className="w-6 h-6 text-blue-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <p className="text-lg text-gray-400 group-hover:text-white transition-colors font-light">{milestone}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal delay-200 relative p-12 glass-card-dark rounded-3xl border border-white/10 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-12 text-center">Our Roadmap</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card p-8 rounded-xl text-center hover:-translate-y-1 transition-transform duration-300">
                <p className="text-blue-500 font-bold text-xl mb-3">Q1 2025</p>
                <p className="text-gray-400 text-sm font-light">Scale pilots across MENA region</p>
              </div>
              <div className="glass-card p-8 rounded-xl text-center hover:-translate-y-1 transition-transform duration-300 bg-blue-500/10 border-blue-500/30 shadow-glow">
                <p className="text-blue-400 font-bold text-xl mb-3">Q2 2025</p>
                <p className="text-gray-300 text-sm font-medium">Launch full platform with AI analytics</p>
              </div>
              <div className="glass-card p-8 rounded-xl text-center hover:-translate-y-1 transition-transform duration-300">
                <p className="text-blue-500 font-bold text-xl mb-3">Q3 2025</p>
                <p className="text-gray-400 text-sm font-light">Expand to global markets</p>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal delay-300 text-center mt-20">
          <button className="group px-8 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-500 transition-all duration-300 flex items-center gap-3 mx-auto shadow-lg transform hover:scale-105">
            <Rocket className="w-5 h-5 group-hover:animate-pulse" />
            Join Our Pilot Program
          </button>
        </div>
      </div>
    </section>
  );
}
