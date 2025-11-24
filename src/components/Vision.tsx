import { Brain, Hand, Settings, Puzzle, Gamepad2, Link } from 'lucide-react';

export default function Vision() {
  const highlights = [
    { icon: Brain, text: 'AI-Agentic Feedback for instant performance evaluation' },
    { icon: Hand, text: 'Spatial interaction with real haptic response' },
    { icon: Settings, text: 'Digital Twins for process simulation and testing' },
    { icon: Puzzle, text: 'Virtual prototyping for product and process design' },
    { icon: Gamepad2, text: 'Mixed Reality collaboration in shared 3D spaces' }
  ];

  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>

      {/* Subtle Gradient Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/10 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white bg-black/50 inline-block px-4 backdrop-blur-sm">
            Beyond Training
          </h2>
          <p className="text-3xl md:text-4xl font-light text-blue-100 bg-black/50 inline-block px-4 backdrop-blur-sm">
            Building <span className="text-blue-500 font-semibold text-glow">Spatial Intelligence</span> for Every Industry.
          </p>
        </div>

        <div className="reveal delay-100 mb-20 p-10 glass-card-dark rounded-3xl border border-white/10">
          <p className="text-xl text-gray-300 leading-relaxed mb-8 font-light">
            ENViSiON XR Labs combines AI and XR to create hyper-realistic training environments where humans and machines learn together.
          </p>
          <p className="text-xl text-gray-300 leading-relaxed font-light">
            With digital twins, haptic holograms, and RT3D prototyping, enterprises cut training time by <span className="text-blue-400 font-bold text-2xl">60%</span> while eliminating risk and material waste.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="reveal glass-card group p-6 rounded-xl hover:border-blue-500/40 transition-all duration-300 hover:bg-white/10"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-5">
                <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500 group-hover:text-blue-400 transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <p className="text-gray-300 text-lg flex-1 leading-relaxed group-hover:text-white transition-colors font-light">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal delay-300 text-center">
          <button className="group px-8 py-4 glass-card text-blue-100 hover:text-white rounded-xl font-semibold transition-all duration-300 flex items-center gap-3 mx-auto hover:bg-blue-600/20">
            <Link className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
            Explore the Platform
          </button>
        </div>
      </div>
    </section>
  );
}
