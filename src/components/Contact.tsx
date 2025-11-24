import { Phone, Mail, MapPin, Gamepad2, Calculator } from 'lucide-react';

export default function Contact() {
  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>

      {/* Ambient Glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white bg-black/50 inline-block px-4 backdrop-blur-sm">
            See Beyond Reality
          </h2>
          <p className="text-2xl font-light text-blue-500 mb-8 text-glow bg-black/50 inline-block px-4 backdrop-blur-sm">
            Train Inside It.
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light">
            Empower your teams to learn, experiment, and innovate inside virtual environments that feel real.
            Start your journey into the Nth dimension today.
          </p>
        </div>

        <div className="reveal delay-100 grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="glass-card group p-8 rounded-xl hover:border-blue-500/40 transition-all duration-300 text-center hover:-translate-y-1">
            <div className="mb-6 p-4 bg-white/5 rounded-full w-fit mx-auto group-hover:bg-blue-500/10 transition-colors">
              <Phone className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-gray-500 text-sm mb-3 uppercase tracking-wider font-medium">Call Us</p>
            <a href="tel:+971527186676" className="text-white text-lg font-medium hover:text-blue-400 transition-colors">
              +971 527 186 676
            </a>
          </div>

          <div className="glass-card group p-8 rounded-xl hover:border-blue-500/40 transition-all duration-300 text-center hover:-translate-y-1">
            <div className="mb-6 p-4 bg-white/5 rounded-full w-fit mx-auto group-hover:bg-blue-500/10 transition-colors">
              <Mail className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-gray-500 text-sm mb-3 uppercase tracking-wider font-medium">Email Us</p>
            <a href="mailto:abdul.basith111193@gmail.com" className="text-white text-lg font-medium hover:text-blue-400 transition-colors break-all">
              abdul.basith111193@gmail.com
            </a>
          </div>

          <div className="glass-card group p-8 rounded-xl hover:border-blue-500/40 transition-all duration-300 text-center hover:-translate-y-1">
            <div className="mb-6 p-4 bg-white/5 rounded-full w-fit mx-auto group-hover:bg-blue-500/10 transition-colors">
              <MapPin className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-gray-500 text-sm mb-3 uppercase tracking-wider font-medium">Location</p>
            <p className="text-white text-lg font-medium">UAE | KSA</p>
          </div>
        </div>

        <div className="reveal delay-200 flex flex-col sm:flex-row gap-6 justify-center">
          <button className="group px-8 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-500 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg transform hover:scale-105">
            <Gamepad2 className="w-5 h-5 group-hover:animate-pulse" />
            Schedule a Demo
          </button>
          <button className="group px-8 py-4 glass-card text-blue-300 hover:text-white rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-105 hover:bg-blue-600/20">
            <Calculator className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
            Try ROI Calculator
          </button>
        </div>
      </div>
    </section>
  );
}
