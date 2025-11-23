import { Zap, Target, RefreshCw, Lightbulb, Gamepad2, TrendingUp } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Enhanced Ambient Glows */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col justify-center h-full py-20">
        <div className="reveal space-y-8 mb-12">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight drop-shadow-2xl">
            ENViSiON XR Labs
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 font-light tracking-wide uppercase opacity-90">
            AI-Powered <span className="text-blue-400 font-semibold text-glow">Spatial Technology</span>
          </p>
        </div>

        <div className="reveal delay-100 flex flex-wrap justify-center gap-4 mb-16">
          {['Spatial Interaction', 'Haptic Holograms', 'Digital Twins', 'RT3D Simulation', 'AI-Driven Skill Evolution'].map((tag, i) => (
            <span key={i} className="glass-card px-6 py-3 rounded-full text-blue-100 text-sm font-medium hover:bg-blue-500/20 cursor-default transition-all duration-300 border-white/5">
              {tag}
            </span>
          ))}
        </div>

        <div className="reveal delay-200 mb-16 space-y-6 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight">
            Experience the <span className="text-blue-500 text-glow">Nth Dimension</span> of Industrial Training.
          </h2>
          <div className="glass-card-dark p-8 rounded-2xl border-white/5">
            <p className="text-lg text-gray-300 leading-relaxed">
              ENViSiON XR Labs fuses AI, Spatial Computing, and Extended Reality to build immersive, measurable, and intelligent training environments.
              Interact with holograms you can feel, train through real-time AI feedback, and prototype virtually.
            </p>
          </div>
        </div>

        <div className="reveal delay-300 flex flex-col sm:flex-row gap-6 justify-center">
          <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-all duration-300 shadow-glow hover:shadow-glow-lg flex items-center justify-center gap-2 transform hover:scale-105">
            <Gamepad2 className="w-5 h-5" />
            Experience a Demo
          </button>
          <button className="px-8 py-4 glass-card text-blue-100 hover:text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105">
            <TrendingUp className="w-5 h-5" />
            Check ROI Impact
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-blue-400 opacity-70">
        <div className="w-6 h-10 border-2 border-current rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-2.5 bg-current rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
