import Footer from '@/components/footer';
//import DefaultHome from '@/components/defaultHome';
export default function AwardsAndRecog() {
  // Awards Data Array Loop
  const awardsData = [
    {
      year: "2025",
      title: "Top Corporate Law Firm",
      organization: "Global Legal Association",
      description: "Recognized for exceptional legal representation and strategic counsel in complex corporate transactions."
    },
    {
      year: "2024",
      title: "Excellence in Civil Advocacy",
      organization: "National Bar Coalition",
      description: "Awarded for outstanding client outcomes, meticulous trial preparation, and integrity in civil litigation."
    },
    {
      year: "2023",
      title: "Client Choice Award",
      organization: "Legal Rights Forum",
      description: "Earned through consecutive top-tier client ratings for dedication, transparency, and tailored solutions."
    }
  ];

  return (
    <section className="bg-[#051429] py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans relative overflow-hidden text-white">
        
      
      {/* Subtle Background Watermark Graphic */}
      <div className="absolute right-[-40px] bottom-[-20px] opacity-[0.02] text-white pointer-events-none hidden lg:block">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-80 h-80">
          <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
        </svg>
      </div>

      {/* 1. Header Text Block */}
      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4 relative z-10">
        <div className="flex items-center space-x-2 text-[#EAA33F] text-xs font-semibold uppercase tracking-widest">
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
          <span>Recognition</span>
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
        </div>

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
          Awards & Recognition
        </h2>

        {/* Elegant Line Break Accent */}
        <div className="flex items-center space-x-1.5 py-1">
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
          <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
        </div>

        <p className="text-sm text-gray-400 max-w-md">
          Our unwavering commitment to legal excellence has been honored by leading industries.
        </p>
      </div>

      {/* 2. Responsive 3-Column Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {awardsData.map((item, idx) => (
          <div 
            key={idx} 
            className="bg-[#0A1E36]/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/40 flex flex-col justify-between min-h-[340px] hover:border-[#EAA33F]/30 transition-all duration-300 group text-center md:text-left"
          >
            <div>
              {/* Year Badge & Trophy Icon Row */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <span className="text-2xl font-serif font-bold text-[#EAA33F] tracking-wide">
                  {item.year}
                </span>
                <div className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-[#EAA33F] group-hover:bg-[#EAA33F] group-hover:text-[#051429] group-hover:border-transparent transition-all duration-300 shadow-sm">
                  {/* Miniature Trophy SVG */}
                  <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/><path d="M12 2a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Z"/>
                  </svg>
                </div>
              </div>

              {/* Title and Organization */}
              <h3 className="text-xl font-serif font-bold text-white mb-1 group-hover:text-[#EAA33F] transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-xs text-[#EAA33F] font-sans font-semibold tracking-wider uppercase mb-4">
                {item.organization}
              </p>
              
              <div className="w-8 h-[1px] bg-gray-700/60 mx-auto md:mx-0 mb-4"></div>

              {/* Description Snippet */}
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <Footer/>
    </section>
  );
}
