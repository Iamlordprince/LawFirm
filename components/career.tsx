import Footer from '@/components/footer';
//import DefaultHome from '@/components/defaultHome';
export default function Career() {
  // Open Positions Data Array Loop
  const positions = [
    {
      title: "Senior Corporate Associate",
      type: "Full-Time",
      location: "Delhi Office",
      experience: "5-7 Years Exp."
    },
    {
      title: "Litigation Paralegal",
      type: "Full-Time",
      location: "Mumbai Office",
      experience: "2-4 Years Exp."
    },
    {
      title: "Legal Legal Intern",
      type: "Paid Internship",
      location: "Remote / Hybrid",
      experience: "Final Year Law Student"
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
          <span>Join Our Team</span>
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
        </div>

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
          Build Your Career With Us
        </h2>

        {/* Elegant Line Break Accent */}
        <div className="flex items-center space-x-1.5 py-1">
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
          <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
        </div>

        <p className="text-sm text-gray-400 max-w-md">
          We look for dedicated, high-caliber legal minds who want to deliver exceptional client outcomes.
        </p>
      </div>

      {/* 2. Structured Job Listings Layout */}
      <div className="max-w-4xl mx-auto space-y-4 relative z-10">
        {positions.map((job, idx) => (
          <div 
            key={idx} 
            className="bg-[#0A1E36]/40 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/40 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-[#EAA33F]/30 transition-all duration-300 group text-center md:text-left"
          >
            {/* Left: Core Job Identifiers */}
            <div>
              <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-[#EAA33F] transition-colors duration-200">
                {job.title}
              </h3>
              
              {/* Meta Tags Row */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-[11px] text-gray-400 font-medium">
                <span className="flex items-center space-x-1 text-[#EAA33F]">
                  <span>💼</span> <span>{job.type}</span>
                </span>
                <span className="hidden md:inline">|</span>
                <span className="flex items-center space-x-1">
                  <span>📍</span> <span>{job.location}</span>
                </span>
                <span className="hidden md:inline">|</span>
                <span className="flex items-center space-x-1">
                  <span>🎓</span> <span>{job.experience}</span>
                </span>
              </div>
            </div>

            {/* Right: Apply Action Trigger Link */}
            <div className="w-full md:w-auto">
              <a 
                href="#contact" 
                className="w-full md:w-auto border border-[#EAA33F] text-[#EAA33F] group-hover:bg-[#EAA33F] group-hover:text-[#051429] text-xs font-bold uppercase tracking-wider py-3.5 px-6 inline-flex items-center justify-center space-x-2 transition-all duration-200 rounded-xl"
              >
                <span>Apply Now</span>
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
