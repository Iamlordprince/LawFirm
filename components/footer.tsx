export default function Footer(){
    return(
        <footer className="bg-[#031124] text-gray-400 py-16 px-6 md:px-12 lg:px-24 font-sans relative overflow-hidden border-t border-slate-900">
  
  {/* Absolute Background Scales Watermark (Bottom Right) */}
  <div className="absolute right-0 bottom-0 opacity-[0.03] text-white pointer-events-none hidden xl:block">
    <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-[380px] h-[380px]">
      <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
    </svg>
  </div>

  <div className="max-w-7xl mx-auto">
    
    {/* 1. Main Footer Columns Content Row */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
      
      {/* COLUMN 1: Brand Profile Info Summary */}
      <div className="flex flex-col space-y-6">
        {/* Main Monogram Branding Logo Mock */}
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full border border-[#EAA33F] flex items-center justify-center text-white font-serif font-bold text-xl bg-[#051A34]">
            LJ
          </div>
          <div>
            <div className="text-xl font-serif font-bold text-white tracking-wider leading-none">LAW JUSTICE</div>
            <div className="text-[10px] tracking-widest text-[#EAA33F] uppercase font-bold mt-1.5 flex items-center justify-between">
              <span className="w-4 h-[1px] bg-[#EAA33F]"></span>
              <span>LAW FIRM</span>
              <span className="w-4 h-[1px] bg-[#EAA33F]"></span>
            </div>
          </div>
        </div>
        {/* Pitch Statement Paragraph */}
        <p className="text-xs leading-relaxed text-gray-400 font-sans max-w-sm">
          At Law Justice, we are committed to providing exceptional legal services with integrity, dedication and a client-first approach. We strive to deliver effective solutions and protect what matters most to you.
        </p>
        {/* Subtle Horizontal Decorative Accent line break */}
        <div className="w-24 h-[1px] bg-slate-800 relative">
          <span className="absolute left-1/2 -translate-x-1/2 -top-[3px] block w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
        </div>
        {/* Social Navigation Node Loops */}
        <div className="flex items-center space-x-2 pt-1">
          {['f', 't', 'in', 'i'].map((icon, idx) => (
            <button key={idx} className="w-8 h-8 rounded-full border border-gray-700/60 flex items-center justify-center text-gray-400 hover:bg-[#EAA33F] hover:text-[#031124] hover:border-transparent transition-all duration-200 text-xs font-semibold">
              {icon === 'f' && 'f'}{icon === 't' && '𝕏'}{icon === 'in' && 'in'}{icon === 'i' && '📷'}
            </button>
          ))}
        </div>
      </div>

      {/* COLUMN 2: Practice Areas Segment Navigation Loop */}
      <div>
        <h3 className="text-lg font-serif font-bold text-white mb-6 tracking-wide relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[1px] after:bg-[#EAA33F]">
          Practice Areas
        </h3>
        <ul className="space-y-3.5 text-xs">
          {["Business Law", "Family Law", "Healthcare Law", "Criminal Law", "Real Estate Law", "Education Law", "Employment Law", "Civil Litigation"].map((area, idx) => (
            <li key={idx}>
              <a href="#" className="flex items-center space-x-2 hover:text-[#EAA33F] transition-colors group">
                <span className="text-[#EAA33F] font-bold text-[9px] group-hover:translate-x-0.5 transition-transform">❯</span>
                <span>{area}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* COLUMN 3: Resource Links Menu Array Loop */}
      <div>
        <h3 className="text-lg font-serif font-bold text-white mb-6 tracking-wide relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[1px] after:bg-[#EAA33F]">
          Useful Links
        </h3>
        <ul className="space-y-3.5 text-xs">
          {["About Us", "Our Attorneys", "Case Results", "Testimonials", "Blog", "FAQs", "Contact Us"].map((link, idx) => (
            <li key={idx}>
              <a href="#" className="flex items-center space-x-2 hover:text-[#EAA33F] transition-colors group">
                <span className="text-[#EAA33F] font-bold text-[9px] group-hover:translate-x-0.5 transition-transform">❯</span>
                <span>{link}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* COLUMN 4: Real-time Context Contact Meta Rows */}
      <div className="flex flex-col space-y-6">
        <h3 className="text-lg font-serif font-bold text-white mb-2 tracking-wide relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[1px] after:bg-[#EAA33F]">
          Contact Info
        </h3>
        
        {/* Address Entry */}
        <div className="flex items-start space-x-4 border-b border-slate-800/50 pb-4">
          <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center flex-shrink-0 text-[#EAA33F]">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <div className="text-xs leading-relaxed text-gray-400">
            3060 Commercial Street Road <br /> Fratton, Australia
          </div>
        </div>

        {/* Hotlines Entry */}
        <div className="flex items-start space-x-4 border-b border-slate-800/50 pb-4">
          <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center flex-shrink-0 text-[#EAA33F]">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </div>
          <div className="text-xs text-gray-400 space-y-1">
            <p>+817 895 74555</p>
            <p>+817 895 74555</p>
          </div>
        </div>

        {/* Mail Inbox Entry */}
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center flex-shrink-0 text-[#EAA33F]">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </div>
          <div className="text-xs text-gray-400 space-y-1">
            <p>help24/7@verdicta.com</p>
            <p>help24/7@verdicta.com</p>
          </div>
        </div>

      </div>
    </div>

    {/* 2. Baseline Copyright Footer Details Bar */}
    <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs space-y-4 md:space-y-0 text-gray-500">
      <p>© 2026 Law Justice. All Rights Reserved.</p>
      
      <div className="flex items-center space-x-4">
        {["Privacy Policy", "Terms of Use", "Disclaimer"].map((term, i) => (
          <div key={i} className="flex items-center space-x-4">
            {i > 0 && <span className="text-slate-800">|</span>}
            <a href="#" className="hover:text-[#EAA33F] transition-colors">{term}</a>
          </div>
        ))}
      </div>
    </div>

  </div>
</footer>
    )
}