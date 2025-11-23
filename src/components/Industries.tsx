import { Building2, Factory, Droplet, HeartPulse, Shield, Truck } from 'lucide-react';

export default function Industries() {
  const industries = [
    { icon: Building2, name: 'Construction & Infrastructure', description: 'Safety, installation & operations' },
    { icon: Factory, name: 'Manufacturing', description: 'Assembly lines & machine operation' },
    { icon: Droplet, name: 'Oil & Gas', description: 'High-risk maintenance & shutdown simulation' },
    { icon: HeartPulse, name: 'Healthcare', description: 'Procedural training & emergency response' },
    { icon: Shield, name: 'Defense', description: 'Tactical & restricted scenario simulation' },
    { icon: Truck, name: 'Logistics', description: 'Equipment handling & safety operations' }
  ];

  return (
    <section className="relative py-32 px-6 bg-black">
      {/* Ambient Glows */}
      <div className="absolute top-0 left-0 w-full h-full bg-blue-900/5 pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Built for Every Industry
          </h2>
          <p className="text-2xl font-light text-blue-400">
            Designed for Transformation.
          </p>
          <p className="text-lg text-gray-400 mt-6 max-w-3xl mx-auto font-light">
            ENViSiON XR Labs is a multi-industry platform that adapts to each sector's unique environment and safety needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="reveal glass-card group relative p-8 rounded-2xl hover:border-blue-500/40 transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 p-4 bg-white/5 rounded-xl w-fit border border-white/10 group-hover:border-blue-500/30 transition-colors">
                <industry.icon className="w-8 h-8 text-blue-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-200 transition-colors">
                {industry.name}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors text-sm leading-relaxed font-light">
                {industry.description}
              </p>
            </div>
          ))}
        </div>

        <div className="reveal delay-300 text-center p-12 glass-card-dark rounded-2xl border border-white/5">
          <p className="text-2xl font-light text-blue-100/80">
            One platform. Infinite industries. Endless possibilities.
          </p>
        </div>
      </div>
    </section>
  );
}
