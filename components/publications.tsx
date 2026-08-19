export default function Publications() {
  const publicationsData = [
    {
      category: "Academic Journal",
      title: "The Evolution of Cross-Border Data Sovereignty",
      result: "Harvard Law Review",
      description: "An in-depth analysis of shifting international legal frameworks governing data privacy, cross-border transfers, and corporate accountability."
    },
    {
      category: "White Paper",
      title: "Mitigating White-Collar Risk in M&A Transactions",
      result: "Industry Research",
      description: "A comprehensive guide examining pre-acquisition due diligence strategies to uncover hidden liabilities and prevent regulatory non-compliance."
    },
    {
      category: "Legal Commentary",
      title: "Arbitration vs. Litigation in High-Stakes Disputes",
      result: "Global Law Journal",
      description: "Evaluating the pros and cons of modern dispute resolution mechanisms for multinational corporations operating in complex economic sectors."
    }
  ];

  return (
    <section className="bg-[#051429] py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans relative overflow-hidden text-white">
      
      {/* Subtle Background Watermark Graphic */}
      <div className="absolute left-[-40px] top-[-20px] opacity-[0.02] text-white pointer-events-none hidden lg:block">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-80 h-80">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
        </svg>
      </div>

      {/* 1. Header Text Block */}
      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4 relative z-10">
        <div className="flex items-center space-x-2 text-[#EAA33F] text-xs font-semibold uppercase tracking-widest">
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
          <span>Research & Literature</span>
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
        </div>

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
          Featured Publications
        </h2>

        {/* Elegant Line Break Accent */}
        <div className="flex items-center space-x-1.5 py-1">
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
          <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
        </div>

        <p className="text-sm text-gray-400 max-w-md">
          Explore scholarly articles, white papers, and expert commentary authored by our legal professionals.
        </p>
      </div>

      {/* 2. Responsive 3-Column Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {publicationsData.map((item, idx) => (
          <div 
            key={idx} 
            className="bg-[#0A1E36]/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/40 flex flex-col justify-between min-h-[380px] hover:border-[#EAA33F]/30 transition-all duration-300 group"
          >
            <div>
              {/* Upper Category Tag & Status Node */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold text-[#EAA33F] tracking-widest uppercase">
                  {item.category}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#EAA33F] animate-pulse"></span>
              </div>

              {/* Title Heading */}
              <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-[#EAA33F] transition-colors duration-200 leading-snug">
                {item.title}
              </h3>

              {/* Highlighted Result Metric Box */}
              <div className="inline-block bg-[#051429]/60 px-3 py-1.5 border border-amber-500/10 rounded-lg text-xs font-bold text-[#EAA33F] mb-6">
                📚 Published In: {item.result}
              </div>

              <div className="w-8 h-[1px] bg-gray-700/60 mb-4"></div>

              {/* Main Narrative Paragraph */}
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                {item.description}
              </p>
            </div>

            {/* Read Link Footer */}
            <div className="pt-6">
              <a href="#" className="inline-flex items-center space-x-2 text-xs font-bold text-[#EAA33F] uppercase tracking-wider group-hover:underline">
                <span>Read Publication</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}