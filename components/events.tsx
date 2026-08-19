import Footer from '@/components/footer';
//import DefaultHome from '@/components/defaultHome';
export default function Events() {
  const eventsData = [
    {
      category: "Global Conference",
      title: "Annual International Law & Ethics Summit",
      result: "500+ Industry Leaders",
      description: "Bringing together top legal minds, corporate executives, and policymakers to discuss the future of cross-border regulatory compliance."
    },
    {
      category: "Masterclass",
      title: "Navigating Complex Corporate Restructuring",
      result: "Live Q&A Session",
      description: "An intensive interactive seminar detailing modern strategies for asset protection and mitigating high-stakes financial litigation."
    },
    {
      category: "Webinar",
      title: "Digital Forensics in Modern White-Collar Defense",
      result: "CPD Accredited",
      description: "Exploring how cutting-edge digital evidence analysis reshapes investigative outcomes and protects corporate integrity."
    }
  ];

  return (
    <section className="bg-[#051429] py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans relative overflow-hidden text-white">
        
      
      {/* Subtle Background Watermark Graphic */}
      <div className="absolute right-[-40px] bottom-[-20px] opacity-[0.02] text-white pointer-events-none hidden lg:block">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-80 h-80">
          <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
        </svg>
      </div>

      {/* 1. Header Text Block */}
      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4 relative z-10">
        <div className="flex items-center space-x-2 text-[#EAA33F] text-xs font-semibold uppercase tracking-widest">
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
          <span>Upcoming Schedule</span>
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
        </div>

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
          Featured Events & Seminars
        </h2>

        {/* Elegant Line Break Accent */}
        <div className="flex items-center space-x-1.5 py-1">
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
          <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
        </div>

        <p className="text-sm text-gray-400 max-w-md">
          Join our expert-led sessions, workshops, and global conferences designed to keep you ahead of legal trends.
        </p>
      </div>

      {/* 2. Responsive 3-Column Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {eventsData.map((item, idx) => (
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
                📅 Details: {item.result}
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
                <span>Register Now</span>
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