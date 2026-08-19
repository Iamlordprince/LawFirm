import Footer from '@/components/footer';
//import DefaultHome from '@/components/defaultHome';
export default function JobDetail() {
  const jobData = [
    {
      category: "Legal Counsel",
      title: "Senior Corporate Litigation Associate",
      result: "Full-Time • Hybrid",
      description: "Seeking an experienced corporate litigator to lead high-stakes cross-border dispute resolution and manage regulatory compliance cases."
    },
    {
      category: "Advisory Team",
      title: "M&A Transaction Specialist",
      result: "Full-Time • Remote",
      description: "Looking for an analytical legal specialist to conduct exhaustive due diligence, risk assessment, and contract structuring for acquisitions."
    },
    {
      category: "Compliance & Risk",
      title: "Digital Forensics & Privacy Analyst",
      result: "Full-Time • On-Site",
      description: "Responsible for executing digital forensic audits and reinforcing internal data security frameworks against emerging corporate fraud threats."
    }
  ];

  return (
    <section className="bg-[#051429] py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans relative overflow-hidden text-white">
        
      
      {/* Subtle Background Watermark Graphic */}
      <div className="absolute right-[-40px] top-[-20px] opacity-[0.02] text-white pointer-events-none hidden lg:block">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-80 h-80">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      </div>

      {/* 1. Header Text Block */}
      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4 relative z-10">
        <div className="flex items-center space-x-2 text-[#EAA33F] text-xs font-semibold uppercase tracking-widest">
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
          <span>Join Our Firm</span>
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
        </div>

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
          Current Career Openings
        </h2>

        {/* Elegant Line Break Accent */}
        <div className="flex items-center space-x-1.5 py-1">
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
          <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
        </div>

        <p className="text-sm text-gray-400 max-w-md">
          Build your future with a premier legal practice dedicated to excellence, innovation, and professional growth.
        </p>
      </div>

      {/* 2. Responsive 3-Column Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {jobData.map((item, idx) => (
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
                💼 Role: {item.result}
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
                <span>Apply For Position</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
      <Footer/>

    </section>
  );
}