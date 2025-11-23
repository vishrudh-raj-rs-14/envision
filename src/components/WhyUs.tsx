import { CheckCircle2, Globe } from 'lucide-react';

export default function WhyUs() {
  const advantages = [
    'Multi-industry adaptability with modular design',
    'AI-native feedback & analytics from day one',
    'Haptic holograms for realistic tactile training',
    'Digital twins & RT3D for prototyping and simulation',
    'MENA-localized content & partnership network'
  ];

  return (
    <section className="relative py-32 px-6 bg-black overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Why ENViSiON XR
          </h2>
          <p className="text-2xl font-light text-blue-200/80">
            AI Inside. Spatial Everywhere. Results Measured.
          </p>
        </div>

        <div className="reveal delay-100 mb-20 p-12 glass-card-dark rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-blue-400 to-blue-600 opacity-50"></div>
          <p className="text-xl text-gray-300 leading-relaxed text-center relative z-10 font-light max-w-4xl mx-auto">
            ENViSiON XR Labs goes beyond VR content — it's an AI-first, data-driven XR ecosystem built for industrial impact.
          </p>
        </div>

        <div className="reveal delay-200 space-y-4 mb-20">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="glass-card group p-6 rounded-xl hover:border-blue-500/30 transition-all duration-300 hover:translate-x-2"
            >
              <div className="flex items-center gap-5">
                <CheckCircle2 className="w-6 h-6 text-blue-500 flex-shrink-0" />
                <p className="text-lg text-gray-400 group-hover:text-white transition-colors font-light">{advantage}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal delay-300 text-center">
          <button className="group px-8 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-500 transition-all duration-300 flex items-center gap-3 mx-auto shadow-glow transform hover:scale-105">
            <Globe className="w-5 h-5" />
            See Why Enterprises Choose ENViSiON XR
          </button>
        </div>
      </div>
    </section>
  );
}
