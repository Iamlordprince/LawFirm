import Link from 'next/link';
import Footer from '@/components/footer';
//import DefaultHome from '@/components/defaultHome';

export default function NotFound() {
  return (
    <section className="bg-[#051429] min-h-[80vh] py-20 px-6 flex flex-col items-center justify-center text-center text-white font-sans relative overflow-hidden">
        
      
      {/* Subtle Background Watermark Graphic */}
      <div className="absolute right-[-40px] bottom-[-20px] opacity-[0.02] text-white pointer-events-none">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-80 h-80">
          <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
        </svg>
      </div>

      {/* Main Content Layout Container */}
      <div className="max-w-md mx-auto flex flex-col items-center space-y-5 relative z-10">
        
        {/* Large 404 Status Header */}
        <h1 className="text-7xl md:text-8xl font-serif font-bold text-[#EAA33F] tracking-wider drop-shadow-md">
          404
        </h1>

        {/* Small Elegant Divider Line */}
        <div className="flex items-center space-x-1.5 py-1">
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
          <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
          <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
        </div>

        {/* Error Context Meta Message */}
        <h2 className="text-xl md:text-2xl font-serif font-semibold text-white">
          Page Not Found
        </h2>

        <p className="text-xs text-gray-400 leading-relaxed font-sans">
          The legal route or case file you are looking for does not exist or has been permanently moved to another directory.
        </p>

        {/* Dynamic Return Anchor Button */}
        <div className="pt-4">
          <Link 
            href="/" 
            className="bg-[#EAA33F] hover:bg-[#d49133] text-[#051429] text-xs font-bold uppercase tracking-wider py-4 px-6 inline-flex items-center space-x-3 transition-colors duration-200 rounded-xl shadow-md font-sans"
          >
            <span>Back to Home</span>
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </Link>
        </div>

      </div>
      <Footer/>
    </section>
  );
}
