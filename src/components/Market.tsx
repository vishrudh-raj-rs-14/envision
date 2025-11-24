import { TrendingUp } from 'lucide-react';

export default function Market() {
  const markets = [
    { industry: 'Construction', size: '$12.4B by 2028', pain: '1 in 5 fatalities from training gaps' },
    { industry: 'Manufacturing', size: '$8.9B by 2027', pain: '$50B unplanned downtime' },
    { industry: 'Oil & Gas', size: '$5.2B by 2026', pain: '6-month technician ramp-up' },
    { industry: 'Healthcare', size: '$4.7B by 2028', pain: '$20B error cost' },
    { industry: 'Defense', size: '$3.2B by 2027', pain: 'Restricted live training' }
  ];

  return (
    <section className="relative py-32 px-6">
      {/* Connecting Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-900/0 via-blue-500/20 to-blue-900/0"></div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6 bg-black/50 inline-flex px-6 py-2 rounded-full backdrop-blur-sm border border-white/5">
            <TrendingUp className="w-10 h-10 text-blue-600" />
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              A $41B Global Market
            </h2>
          </div>
          <p className="text-2xl font-light text-blue-400/90 bg-black/50 inline-block px-4 backdrop-blur-sm">
            and MENA Leads the Way.
          </p>
        </div>

        <div className="reveal delay-100 mb-20 p-10 glass-card-dark rounded-3xl border border-white/10 backdrop-blur-lg">
          <p className="text-xl text-gray-300 leading-relaxed text-center font-light max-w-4xl mx-auto">
            Global XR training will surpass <span className="text-blue-500 font-semibold">$41B by 2030</span>, with MENA's market estimated at <span className="text-blue-400 font-semibold">$3B</span> driven by Vision 2030 and Operation 300bn.
          </p>
        </div>

        <div className="reveal delay-200 space-y-4 mb-20">
          <h3 className="text-2xl font-bold text-white text-center mb-8">Market Breakdown</h3>
          {markets.map((market, index) => (
            <div
              key={index}
              className="glass-card group p-6 rounded-xl hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div>
                  <h4 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">{market.industry}</h4>
                </div>
                <div className="text-center">
                  <p className="text-blue-500 font-medium text-lg">{market.size}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-500 group-hover:text-gray-400 font-light">{market.pain}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal delay-300 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card p-8 rounded-2xl hover:border-blue-500/40 transition-all duration-300 group">
            <h4 className="text-2xl font-bold text-blue-500 mb-4 group-hover:text-blue-400 transition-colors">Vision 2030</h4>
            <p className="text-gray-400 text-base leading-relaxed font-light">Saudi Arabia's ambitious transformation program driving massive investment in industrial upskilling and technology adoption.</p>
          </div>
          <div className="glass-card p-8 rounded-2xl hover:border-blue-500/40 transition-all duration-300 group">
            <h4 className="text-2xl font-bold text-blue-600 mb-4 group-hover:text-blue-500 transition-colors">Operation 300bn</h4>
            <p className="text-gray-400 text-base leading-relaxed font-light">UAE's industrial strategy targeting $300B in manufacturing output, creating unprecedented demand for skilled workforce training.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
