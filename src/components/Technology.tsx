import { Cpu, Eye, Wifi, Hand, Box, BarChart3 } from 'lucide-react';

export default function Technology() {
  const techs = [
    { icon: Cpu, title: '6DOF VR Headsets', description: '110° horizontal & 96° vertical FOV' },
    { icon: Cpu, title: 'High Performance', description: 'Supports 120 fps, 4K resolution & 3D spatial audio' },
    { icon: Eye, title: 'AI Hand & Eye Tracking', description: 'Object detection algorithms' },
    { icon: Wifi, title: 'BLE/Wi-Fi Integration', description: 'Hardware integration for external tools' },
    { icon: Hand, title: 'Haptic Feedback', description: 'Real XR interaction with spatial holograms' },
    { icon: Box, title: 'XR Game Engine', description: 'Platform-agnostic (iOS, Android, Vision OS, Windows)' },
    { icon: Box, title: '3D Pipeline', description: 'Modeling, Rigging, Animation & Simulation' },
    { icon: BarChart3, title: 'AI Processing', description: 'Billions of data points in real time' }
  ];

  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>

      {/* Ambient Glows */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white bg-black/50 inline-block px-4 backdrop-blur-sm">
            Spatial Precision
          </h2>
          <p className="text-2xl font-light text-gray-400 bg-black/50 inline-block px-4 backdrop-blur-sm">Powered by <span className="text-blue-500 font-semibold text-glow">AI</span>.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {techs.map((tech, index) => (
            <div
              key={index}
              className="reveal glass-card group p-6 rounded-xl hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="mb-5 p-3 bg-white/5 rounded-lg w-fit border border-white/10 group-hover:border-blue-500/30 transition-colors">
                <tech.icon className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-base font-semibold text-white mb-3 group-hover:text-blue-200 transition-colors">{tech.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">{tech.description}</p>
            </div>
          ))}
        </div>

        <div className="reveal delay-200 relative p-12 glass-card-dark rounded-3xl border border-white/5 overflow-hidden">
          <div className="relative text-center z-10">
            <h3 className="text-2xl font-bold text-white mb-12">Technology Stack Flow</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
              <div className="glass-card p-6 w-full md:w-auto rounded-xl border-white/10">
                <p className="text-blue-300 font-medium">Sensors & Input</p>
              </div>
              <div className="hidden md:block text-2xl text-blue-500/30">→</div>
              <div className="block md:hidden text-2xl text-blue-500/30">↓</div>
              
              <div className="glass-card p-8 w-full md:w-auto rounded-xl border-blue-500/30 shadow-glow bg-blue-500/10">
                <p className="text-blue-400 font-bold text-lg">AI Engine</p>
              </div>
              
              <div className="hidden md:block text-2xl text-blue-500/30">→</div>
              <div className="block md:hidden text-2xl text-blue-500/30">↓</div>
              
              <div className="glass-card p-6 w-full md:w-auto rounded-xl border-white/10">
                <p className="text-blue-300 font-medium">XR Output</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
