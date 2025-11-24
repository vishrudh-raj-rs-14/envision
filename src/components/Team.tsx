import { Users, MessageCircle } from 'lucide-react';

export default function Team() {
  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>

      {/* Ambient Glow */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <div className="flex items-center justify-center gap-5 mb-8">
            <div className="p-3 glass-card rounded-full bg-black/50 backdrop-blur-md">
              <Users className="w-8 h-8 text-blue-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white bg-black/50 inline-block px-4 backdrop-blur-sm">
              Team's Note
            </h2>
          </div>
          <p className="text-2xl font-light text-blue-200/90 text-glow bg-black/50 inline-block px-4 backdrop-blur-sm">
            Engineering the Future of Learning — One Dimension Higher.
          </p>
        </div>

        <div className="reveal delay-100 relative p-12 glass-card-dark rounded-3xl border-l-4 border-l-blue-500 border-y border-r border-white/5 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[80px] pointer-events-none"></div>

          <div className="relative z-10">
            <div className="text-6xl text-blue-500/30 mb-6 font-serif">"</div>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 italic font-light tracking-wide">
              At ENViSiON XR Labs, we merge AI, spatial tech, and human imagination to redefine how industries build skills.
            </p>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed italic font-light tracking-wide">
              We're not training people for machines — we're training humans to work with them.
            </p>
            <div className="text-6xl text-blue-500/30 mt-6 text-right font-serif">"</div>
          </div>
        </div>

        <div className="reveal delay-200 text-center mt-20">
          <button className="group px-8 py-4 glass-card text-blue-300 hover:text-white rounded-xl font-medium transition-all duration-300 flex items-center gap-3 mx-auto hover:bg-blue-600/20">
            <MessageCircle className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
            Connect with the Team
          </button>
        </div>
      </div>
    </section>
  );
}
