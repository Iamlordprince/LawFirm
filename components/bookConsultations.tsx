import Footer from '@/components/footer';
//import DefaultHome from '@/components/defaultHome';
export default function BookConsultation() {
  return (
    
    <section className="bg-[#051429] py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans relative overflow-hidden text-white">
        
      
      {/* Subtle Background Watermark Graphic */}
      <div className="absolute right-[-40px] bottom-[-20px] opacity-[0.02] text-white pointer-events-none hidden lg:block">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-80 h-80">
          <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
        </svg>
      </div>

      {/* 1. Header Text Block */}
      <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center space-y-4 relative z-10">
        <div className="flex items-center space-x-2 text-[#EAA33F] text-xs font-semibold uppercase tracking-widest">
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
          <span>Schedule</span>
          <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
        </div>

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
          Book A Free Consultation
        </h2>

        {/* Elegant Line Break Accent */}
        <div className="flex items-center space-x-1.5 py-1">
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
          <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
        </div>

        <p className="text-sm text-gray-400 max-w-md">
          Take the first step toward resolving your legal matter. Fill out the details below to request a slot.
        </p>
      </div>

      {/* 2. Structured Form Container Container */}
      <div className="max-w-2xl mx-auto bg-[#0A1E36]/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/40 relative z-10 shadow-2xl">
        <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
          
          {/* Full Name & Email Input Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col space-y-2">
              <label className="text-xs font-semibold text-gray-300">Your Name *</label>
              <input 
                type="text" 
                placeholder="Enter full name" 
                className="w-full text-xs p-4 bg-[#051429]/60 border border-gray-700/50 rounded-xl focus:outline-none focus:border-[#EAA33F] text-white placeholder-gray-500 transition-colors" 
                required 
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-xs font-semibold text-gray-300">Email Address *</label>
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="w-full text-xs p-4 bg-[#051429]/60 border border-gray-700/50 rounded-xl focus:outline-none focus:border-[#EAA33F] text-white placeholder-gray-500 transition-colors" 
                required 
              />
            </div>
          </div>

          {/* Phone Number & Preferred Date Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col space-y-2">
              <label className="text-xs font-semibold text-gray-300">Phone Number *</label>
              <input 
                type="tel" 
                placeholder="Enter phone number" 
                className="w-full text-xs p-4 bg-[#051429]/60 border border-gray-700/50 rounded-xl focus:outline-none focus:border-[#EAA33F] text-white placeholder-gray-500 transition-colors" 
                required 
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-xs font-semibold text-gray-300">Preferred Date *</label>
              <input 
                type="date" 
                className="w-full text-xs p-4 bg-[#051429]/60 border border-gray-700/50 rounded-xl focus:outline-none focus:border-[#EAA33F] text-white placeholder-gray-500 transition-colors calendar-dark" 
                required 
              />
            </div>
          </div>

          {/* Practice Area Selection Dropdown */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-semibold text-gray-300">Select Practice Area *</label>
            <div className="relative">
              <select 
                className="w-full text-xs p-4 bg-[#051429]/60 border border-gray-700/50 rounded-xl appearance-none focus:outline-none focus:border-[#EAA33F] text-gray-400 font-medium transition-colors" 
                required
              >
                <option value="">Choose a legal field</option>
                <option value="corporate">Corporate & Business Law</option>
                <option value="civil">Civil Litigation</option>
                <option value="family">Family & Divorce Law</option>
                <option value="criminal">Criminal Defense</option>
              </select>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#EAA33F] text-[10px]">▼</span>
            </div>
          </div>

          {/* Brief Message Input Field */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-semibold text-gray-300">Brief Case Overview *</label>
            <textarea 
              rows={4} 
              placeholder="Describe your legal situation briefly..." 
              className="w-full text-xs p-4 bg-[#051429]/60 border border-gray-700/50 rounded-xl focus:outline-none focus:border-[#EAA33F] text-white placeholder-gray-500 transition-colors resize-none" 
              required
            ></textarea>
          </div>

          {/* Action Submit Button */}
          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full bg-[#EAA33F] hover:bg-[#d49133] text-[#051429] text-xs font-bold uppercase tracking-wider py-4 px-6 flex items-center justify-center space-x-3 transition-colors duration-200 rounded-xl shadow-md"
            >
              <span>Confirm Appointment</span>
              <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
          </div>

        </form>
      </div>
      <Footer/>
    </section>
  );
}
