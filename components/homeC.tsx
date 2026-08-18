import { Scale } from 'lucide-react';
import CommonAbout from '@/components/commonAbout';
import Navbar from '@/components/navBar/navBar';

export default function HomePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24 md:py-32">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Transforming Equity <br />
            With Precision And <br/>
            <span className="text-amber-400">Gentle Advocacy</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl">
            We provide trusted legal representation with a strategic approach, delivering clear guidance, strong advocacy, and reliable solutions 
            for individuals and businesses seeking justice, protection, and long-term legal confidence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <a 
              href="#contact" 
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-8 py-3 rounded shadow transition text-center"
            >
              Book Appointment
            </a>
            
          </div>
        </div>
      </section>
      <section className="bg-white py-16 px-4 max-w-7xl mx-auto">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    
    {/* Card 1: Strategic Legal Excellence */}
    <div className="relative p-8 rounded-2xl shadow-md overflow-hidden bg-[#0E2238] text-white min-h-[380px]">
      {/* Background Watermark */}
      <div className="absolute right-[-30px] bottom-[-20px] pointer-events-none text-white opacity-5">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-60 h-60">
          <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
        </svg>
      </div>
      {/* Icon Circle */}
      <div className="w-14 h-14 rounded-full flex items-center justify-center mb-8 border border-[#D4AF37] text-[#D4AF37]">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
          <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
        </svg>
      </div>
      {/* Card Content */}
      <h3 className="text-2xl font-serif font-medium tracking-wide leading-snug mb-4 max-w-[240px]">
        Strategic Legal Excellence
      </h3>
      <div className="w-8 h-[2px] bg-[#D4AF37] mb-6"></div>
      <p className="text-sm leading-relaxed font-sans text-gray-300">
        We deliver strategic legal solutions with precision and insight, protecting your rights and achieving the best possible outcomes.
      </p>
    </div>

    {/* Card 2: Trusted Guidance */}
    <div className="relative p-8 rounded-2xl shadow-md overflow-hidden bg-[#0E2238] text-white min-h-[380px]">
      {/* Background Watermark */}
      <div className="absolute right-[-30px] bottom-[-20px] pointer-events-none text-white opacity-5">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-60 h-60">
          <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
        </svg>
      </div>
      {/* Icon Circle */}
      <div className="w-14 h-14 rounded-full flex items-center justify-center mb-8 border border-[#D4AF37] text-[#D4AF37]">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
          <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
        </svg>
      </div>
      {/* Card Content */}
      <h3 className="text-2xl font-serif font-medium tracking-wide leading-snug mb-4 max-w-[240px]">
        Trusted Guidance, Personalized Solutions
      </h3>
      <div className="w-8 h-[2px] bg-[#D4AF37] mb-6"></div>
      <p className="text-sm leading-relaxed font-sans text-gray-300">
        We take the time to understand your unique needs and provide tailored legal strategies with clear communication and dedicated support.
      </p>
    </div>

    {/* Card 3: Proven Results (Orange/Featured Theme) */}
    <div className="relative p-8 rounded-2xl shadow-md overflow-hidden bg-[#EAA33F] text-[#1E293B] min-h-[380px]">
      {/* Background Watermark */}
      <div className="absolute right-[-30px] bottom-[-20px] pointer-events-none text-[#0E2238] opacity-5">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" className="w-60 h-60">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/><path d="M12 2a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Z"/>
        </svg>
      </div>
      {/* Icon Circle */}
      <div className="w-14 h-14 rounded-full flex items-center justify-center mb-8 bg-white text-[#EAA33F]">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polygon points="12 11 13.5 14.5 17 14.5 14 16.5 15.5 20 12 18 8.5 20 10 16.5 7 14.5 10.5 14.5"/>
        </svg>
      </div>
      {/* Card Content */}
      <h3 className="text-2xl font-serif font-medium tracking-wide leading-snug mb-4 max-w-[240px]">
        Proven Results, Lasting Impact
      </h3>
      <div className="w-8 h-[2px] bg-[#1E293B] mb-6"></div>
      <p className="text-sm leading-relaxed font-sans text-[#334155]">
        Our track record of success reflects our commitment to excellence, integrity, and achieving results that truly make a difference.
      </p>
    </div>

  </div>
</section>
<CommonAbout/>
    
<section className="bg-[#FAF9F6] py-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans">
  
  {/* Header Text Block */}
  <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4">
    {/* Small Tagline */}
    <div className="flex items-center space-x-2 text-[#EAA33F] text-xs font-semibold uppercase tracking-wider">
      <span className="w-4 h-[1px] bg-[#EAA33F]"></span>
      <span>Our Services</span>
      <span className="w-4 h-[1px] bg-[#EAA33F]"></span>
    </div>

    {/* Main Headline */}
    <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#0E2238] leading-tight">
      Comprehensive Legal Solutions <br />
      Tailored To <span className="text-[#EAA33F]">Your Needs</span>
    </h2>

    {/* Golden Accent Line */}
    <div className="w-12 h-[2px] bg-[#EAA33F] my-2"></div>

    {/* Intro Subtext */}
    <p className="text-sm text-gray-600 leading-relaxed">
      We offer a wide range of legal services designed to protect your rights, resolve your challenges, and help you achieve the best possible outcomes.
    </p>
  </div>

  {/* Responsive 4-Column Grid Container */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

    {/* Card 1: Civil Litigation */}
    <div className="bg-[#0E2238] rounded-xl overflow-hidden shadow-lg border border-slate-800 flex flex-col justify-between group min-h-[460px]">
      <div>
        {/* Top Image Window */}
        <div className="h-44 w-full relative bg-slate-900">
          <img src="/path-to-civil.jpg" alt="Civil Litigation" className="w-full h-full object-cover opacity-80" />
          {/* Overlapping Absolute Icon Badge */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-14 h-14 bg-[#0E2238] rounded-full border border-[#EAA33F] flex items-center justify-center text-[#EAA33F] z-10">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
              <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
            </svg>
          </div>
        </div>
        {/* Body Text */}
        <div className="pt-10 px-6 pb-4 text-center">
          <h3 className="text-xl font-serif text-white font-medium mb-3">Civil Litigation</h3>
          <div className="w-6 h-[1px] bg-[#EAA33F] mx-auto mb-4"></div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Effective legal representation in civil disputes to protect your rights and secure favorable outcomes.
          </p>
        </div>
      </div>
      {/* Dynamic Link */}
      <div className="pb-6 text-center">
        <a href="#" className="inline-flex items-center space-x-2 text-xs font-semibold text-[#EAA33F] uppercase tracking-wider group-hover:text-white transition-colors duration-200">
          <span>Learn More</span>
          <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>
    </div>

    {/* Card 2: Contract Drafting */}
    <div className="bg-[#0E2238] rounded-xl overflow-hidden shadow-lg border border-slate-800 flex flex-col justify-between group min-h-[460px]">
      <div>
        <div className="h-44 w-full relative bg-slate-900">
          <img src="/path-to-contract.jpg" alt="Contract Drafting" className="w-full h-full object-cover opacity-80" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-14 h-14 bg-[#0E2238] rounded-full border border-[#EAA33F] flex items-center justify-center text-[#EAA33F] z-10">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
        </div>
        <div className="pt-10 px-6 pb-4 text-center">
          <h3 className="text-xl font-serif text-white font-medium mb-3">Contract Drafting</h3>
          <div className="w-6 h-[1px] bg-[#EAA33F] mx-auto mb-4"></div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Clear, precise, and legally sound contracts tailored to your business and personal needs.
          </p>
        </div>
      </div>
      <div className="pb-6 text-center">
        <a href="#" className="inline-flex items-center space-x-2 text-xs font-semibold text-[#EAA33F] uppercase tracking-wider group-hover:text-white transition-colors duration-200">
          <span>Learn More</span>
          <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>
    </div>

    {/* Card 3: Criminal Defense */}
    <div className="bg-[#0E2238] rounded-xl overflow-hidden shadow-lg border border-slate-800 flex flex-col justify-between group min-h-[460px]">
      <div>
        <div className="h-44 w-full relative bg-slate-900">
          <img src="/path-to-defense.jpg" alt="Criminal Defense" className="w-full h-full object-cover opacity-80" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-14 h-14 bg-[#0E2238] rounded-full border border-[#EAA33F] flex items-center justify-center text-[#EAA33F] z-10">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
              <path d="m14 13-5 5 2 2 5-5-2-2z"/><path d="m10 9-5 5 2 2 5-5-2-2z"/><path d="m17 2-3 3 5 5 3-3-5-5z"/><path d="M2 22h8"/>
            </svg>
          </div>
        </div>
        <div className="pt-10 px-6 pb-4 text-center">
          <h3 className="text-xl font-serif text-white font-medium mb-3">Criminal Defense</h3>
          <div className="w-6 h-[1px] bg-[#EAA33F] mx-auto mb-4"></div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Strategic defense and aggressive representation to protect your rights and your future.
          </p>
        </div>
      </div>
      <div className="pb-6 text-center">
        <a href="#" className="inline-flex items-center space-x-2 text-xs font-semibold text-[#EAA33F] uppercase tracking-wider group-hover:text-white transition-colors duration-200">
          <span>Learn More</span>
          <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>
    </div>

    {/* Card 4: Family Law */}
    <div className="bg-[#0E2238] rounded-xl overflow-hidden shadow-lg border border-slate-800 flex flex-col justify-between group min-h-[460px]">
      <div>
        <div className="h-44 w-full relative bg-slate-900">
          <img src="/path-to-family.jpg" alt="Family Law" className="w-full h-full object-cover opacity-80" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-14 h-14 bg-[#0E2238] rounded-full border border-[#EAA33F] flex items-center justify-center text-[#EAA33F] z-10">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
        </div>
        <div className="pt-10 px-6 pb-4 text-center">
          <h3 className="text-xl font-serif text-white font-medium mb-3">Family Law</h3>
          <div className="w-6 h-[1px] bg-[#EAA33F] mx-auto mb-4"></div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Compassionate legal support for family matters, including divorce, custody, and more.
          </p>
        </div>
      </div>
      <div className="pb-6 text-center">
        <a href="#" className="inline-flex items-center space-x-2 text-xs font-semibold text-[#EAA33F] uppercase tracking-wider group-hover:text-white transition-colors duration-200">
          <span>Learn More</span>
          <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>
    </div>

  </div>

  {/* Bottom Carousel Indicator Dots Layout */}
  <div className="flex items-center justify-center space-x-2 mt-12">
    <span className="w-2.5 h-2.5 bg-[#EAA33F] rounded-full cursor-pointer"></span>
    <span className="w-2.5 h-2.5 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 transition-colors"></span>
    <span className="w-2.5 h-2.5 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 transition-colors"></span>
  </div>

</section>
<section className="bg-white py-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans">
  
  {/* 1. Header Text Block */}
  <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4">
    <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0E2238] leading-tight">
      A Clear Process. <br />
      Focused On <span className="text-[#EAA33F]">Your Success.</span>
    </h2>
    {/* Small Golden Accent Line */}
    <div className="w-12 h-[2px] bg-[#EAA33F] my-2"></div>
    <p className="text-sm text-gray-500 leading-relaxed max-w-xl">
      We follow a proven approach to deliver effective legal solutions that protect your rights and achieve the best possible outcomes.
    </p>
  </div>

  {/* 2. Process Stepper and Grid Section */}
  <div className="relative">
    
    {/* Horizontal Dotted Connector Line (Hidden on mobile stack, visible on desktop rows) */}
    <div className="hidden xl:block absolute top-[68px] left-[12%] right-[12%] border-b-2 border-dotted border-gray-300 z-0"></div>

    {/* 4-Column Grid Container */}
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 relative z-10">

      {/* STEP 1 */}
      <div className="flex flex-col items-center text-center group">
        {/* Step Indicator Header */}
        <span className="text-[10px] font-bold tracking-widest text-[#EAA33F] uppercase mb-3">Step 01</span>
        {/* Circular Icon Container with dotted node */}
        <div className="relative w-16 h-16 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#EAA33F] mb-6">
          <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            <path d="M8 10h.01M12 10h.01M16 10h.01"/>
          </svg>
          {/* Connector Dot Node */}
          <div className="hidden xl:block absolute right-[-14px] top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full border border-white"></div>
        </div>
        {/* Step Image */}
        <div className="w-full h-44 rounded-xl overflow-hidden shadow-sm bg-slate-100 mb-6">
          <img src="/path-to-step1.jpg" alt="Consultation" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        {/* Step Context */}
        <h3 className="text-xl font-serif text-[#0E2238] font-bold mb-2">Consultation</h3>
        <p className="text-xs text-gray-500 leading-relaxed max-w-[240px]">
          We listen to your concerns, understand your situation, and evaluate your case to provide clear guidance.
        </p>
      </div>

      {/* STEP 2 */}
      <div className="flex flex-col items-center text-center group">
        <span className="text-[10px] font-bold tracking-widest text-[#EAA33F] uppercase mb-3">Step 02</span>
        <div className="relative w-16 h-16 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#EAA33F] mb-6">
          <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
            <circle cx="10" cy="13" r="2"/><path d="m16 19-3-3"/>
          </svg>
          <div className="hidden xl:block absolute right-[-14px] top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full border border-white"></div>
        </div>
        <div className="w-full h-44 rounded-xl overflow-hidden shadow-sm bg-slate-100 mb-6">
          <img src="/path-to-step2.jpg" alt="Strategy and Plan" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <h3 className="text-xl font-serif text-[#0E2238] font-bold mb-2">Strategy & Plan</h3>
        <p className="text-xs text-gray-500 leading-relaxed max-w-[240px]">
          Our team develops a customized legal strategy tailored to your goals and the specifics of your case.
        </p>
      </div>

      {/* STEP 3 */}
      <div className="flex flex-col items-center text-center group">
        <span className="text-[10px] font-bold tracking-widest text-[#EAA33F] uppercase mb-3">Step 03</span>
        <div className="relative w-16 h-16 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#EAA33F] mb-6">
          <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
          </svg>
          <div className="hidden xl:block absolute right-[-14px] top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full border border-white"></div>
        </div>
        <div className="w-full h-44 rounded-xl overflow-hidden shadow-sm bg-slate-100 mb-6">
          <img src="/path-to-step3.jpg" alt="Action and Representation" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <h3 className="text-xl font-serif text-[#0E2238] font-bold mb-2">Action & Representation</h3>
        <p className="text-xs text-gray-500 leading-relaxed max-w-[240px]">
          We take decisive action and advocate for your rights with dedication, skill, and attention to detail.
        </p>
      </div>

      {/* STEP 4 */}
      <div className="flex flex-col items-center text-center group">
        <span className="text-[10px] font-bold tracking-widest text-[#EAA33F] uppercase mb-3">Step 04</span>
        <div className="w-16 h-16 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#EAA33F] mb-6">
          <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <div className="w-full h-44 rounded-xl overflow-hidden shadow-sm bg-slate-100 mb-6">
          <img src="/path-to-step4.jpg" alt="Resolution and Results" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <h3 className="text-xl font-serif text-[#0E2238] font-bold mb-2">Resolution & Results</h3>
        <p className="text-xs text-gray-500 leading-relaxed max-w-[240px]">
          We work tirelessly to achieve the best possible outcome and provide support every step of the way.
        </p>
      </div>

    </div>
  </div>

  {/* Optional Center Focus Dot Accent */}
  <div className="w-1 h-1 bg-[#EAA33F] rounded-full mx-auto mt-12 opacity-50"></div>

</section>

<section className="bg-[#FAF9F6] py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans relative overflow-hidden">
  
  {/* Elegant Columns/Leaves Watermark Background Effects */}
  <div className="absolute left-0 top-0 bottom-0 w-1/4 opacity-10 bg-no-repeat bg-left bg-contain pointer-events-none hidden lg:block" style={{ backgroundImage: "url('/path-to-column-watermark.png')" }}></div>
  <div className="absolute right-0 top-0 bottom-0 w-1/4 opacity-15 bg-no-repeat bg-right bg-contain pointer-events-none hidden lg:block" style={{ backgroundImage: "url('/path-to-leaves-watermark.png')" }}></div>

  {/* Header Container */}
  <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4 relative z-10">
    <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0E2238] leading-tight">
      Built On Experience. <br />
      Driven By <span className="text-[#EAA33F]">Results.</span>
    </h2>

    {/* Elegant Line Break Accent */}
    <div className="flex items-center space-x-1.5 py-2">
      <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
      <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
      <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
    </div>

    <p className="text-sm text-gray-500 leading-relaxed max-w-xl">
      Our commitment to excellence has earned the trust of clients and delivered successful outcomes across a wide range of cases.
    </p>
  </div>

  {/* Counter Cards Grid Layout with Intercepting Gold Diamonds */}
  <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4">
    
    {/* CARD 1: Award Winning */}
    <div className="w-full bg-white rounded-2xl p-8 text-center shadow-xl shadow-slate-200/50 border-b-4 border-[#EAA33F] flex flex-col items-center justify-between min-h-[300px]">
      <div className="w-16 h-16 rounded-full bg-[#FAF9F6] border border-amber-100 flex items-center justify-center text-[#EAA33F] mb-6 shadow-inner">
        {/* Trophy Icon */}
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/><path d="M12 2a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Z"/>
          <circle cx="12" cy="8" r="1"/>
        </svg>
      </div>
      <div>
        <div className="w-12 h-[1px] bg-gray-200 mx-auto mb-4"></div>
        <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#0E2238] tracking-tight mb-2">110+</h3>
        <span className="text-[10px] font-bold tracking-widest text-[#0E2238] uppercase">Award Winning</span>
        <div className="w-6 h-[2px] bg-[#EAA33F] mx-auto mt-4"></div>
      </div>
    </div>

    {/* Separator Diamond 1 */}
    <div className="hidden lg:block text-[#EAA33F] opacity-60 flex-shrink-0 mx-2">
      <span className="block w-2 h-2 bg-[#EAA33F] rotate-45"></span>
    </div>

    {/* CARD 2: Successful Cases */}
    <div className="w-full bg-white rounded-2xl p-8 text-center shadow-xl shadow-slate-200/50 border-b-4 border-[#EAA33F] flex flex-col items-center justify-between min-h-[300px]">
      <div className="w-16 h-16 rounded-full bg-[#FAF9F6] border border-amber-100 flex items-center justify-center text-[#EAA33F] mb-6 shadow-inner">
        {/* Document Pass Icon */}
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
          <circle cx="12" cy="14" r="3"/><path d="m11 14 1 1 2-2"/>
        </svg>
      </div>
      <div>
        <div className="w-12 h-[1px] bg-gray-200 mx-auto mb-4"></div>
        <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#0E2238] tracking-tight mb-2">900+</h3>
        <span className="text-[10px] font-bold tracking-widest text-[#0E2238] uppercase">Successful Cases</span>
        <div className="w-6 h-[2px] bg-[#EAA33F] mx-auto mt-4"></div>
      </div>
    </div>

    {/* Separator Diamond 2 */}
    <div className="hidden lg:block text-[#EAA33F] opacity-60 flex-shrink-0 mx-2">
      <span className="block w-2 h-2 bg-[#EAA33F] rotate-45"></span>
    </div>

    {/* CARD 3: Satisfied Clients */}
    <div className="w-full bg-white rounded-2xl p-8 text-center shadow-xl shadow-slate-200/50 border-b-4 border-[#EAA33F] flex flex-col items-center justify-between min-h-[300px]">
      <div className="w-16 h-16 rounded-full bg-[#FAF9F6] border border-amber-100 flex items-center justify-center text-[#EAA33F] mb-6 shadow-inner">
        {/* Rating Stars Group Icon */}
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <polygon points="19 3 20 5 22 5 20.5 6.5 21 8.5 19 7.5 17 8.5 17.5 6.5 16 5 18 5 19 3" strokeWidth="1"/>
        </svg>
      </div>
      <div>
        <div className="w-12 h-[1px] bg-gray-200 mx-auto mb-4"></div>
        <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#0E2238] tracking-tight mb-2">850+</h3>
        <span className="text-[10px] font-bold tracking-widest text-[#0E2238] uppercase">Satisfied Clients</span>
        <div className="w-6 h-[2px] bg-[#EAA33F] mx-auto mt-4"></div>
      </div>
    </div>

    {/* Separator Diamond 3 */}
    <div className="hidden lg:block text-[#EAA33F] opacity-60 flex-shrink-0 mx-2">
      <span className="block w-2 h-2 bg-[#EAA33F] rotate-45"></span>
    </div>

    {/* CARD 4: Expert Attorneys */}
    <div className="w-full bg-white rounded-2xl p-8 text-center shadow-xl shadow-slate-200/50 border-b-4 border-[#EAA33F] flex flex-col items-center justify-between min-h-[300px]">
      <div className="w-16 h-16 rounded-full bg-[#FAF9F6] border border-amber-100 flex items-center justify-center text-[#EAA33F] mb-6 shadow-inner">
        {/* Lawyers/Scale Badge Layout Icon */}
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="19" cy="8" r="3"/>
        </svg>
      </div>
      <div>
        <div className="w-12 h-[1px] bg-gray-200 mx-auto mb-4"></div>
        <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#0E2238] tracking-tight mb-2">965+</h3>
        <span className="text-[10px] font-bold tracking-widest text-[#0E2238] uppercase">Expert Attorneys</span>
        <div className="w-6 h-[2px] bg-[#EAA33F] mx-auto mt-4"></div>
      </div>
    </div>

  </div>
</section>
<section className="bg-[#051429] py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans relative overflow-hidden text-center text-white">
  
  {/* Left and Right Blurred Background Watermarks */}
  <div className="absolute left-[-60px] top-1/2 -translate-y-1/2 opacity-[0.03] text-white pointer-events-none hidden xl:block">
    <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-[300px] h-[300px]">
      <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
    </svg>
  </div>

  {/* Header Block */}
  <div className="max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4 relative z-10">
    <div className="flex items-center space-x-2 text-[#EAA33F] text-xs font-semibold uppercase tracking-widest">
      <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
      <span>Testimonials</span>
      <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
    </div>

    <div className="text-[#EAA33F] opacity-90 py-1">
      <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 mx-auto">
        <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
      </svg>
    </div>

    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-wide">
      Testimonials
    </h2>

    <div className="flex items-center space-x-1.5 py-1">
      <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
      <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
      <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
    </div>

    <p className="text-sm text-gray-400 max-w-md">
      What our clients say about their experience working with us.
    </p>
  </div>

  {/* Testimonials Carousel Wrapper with Left/Right Buttons */}
  <div className="relative max-w-6xl mx-auto px-4 md:px-12">
    
    {/* Left Arrow Button */}
    <button className="absolute left-[-20px] md:left-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-gray-600/60 flex items-center justify-center text-white hover:bg-[#EAA33F] hover:border-transparent hover:text-[#051429] transition-all z-20 group">
      <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><polyline points="15 18 9 12 15 6"/></svg>
    </button>

    {/* Cards Grid Container */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">

      {/* CARD 1 */}
      <div className="bg-[#0A1E36]/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/40 flex flex-col justify-between items-center text-center min-h-[440px] hover:border-[#EAA33F]/30 transition-all duration-300">
        <div className="flex flex-col items-center w-full">
          {/* Quote Mark */}
          <span className="text-4xl font-serif text-[#EAA33F] font-bold leading-none mb-2">“</span>
          <div className="w-8 h-[1px] bg-gray-700/60 mb-6"></div>
          {/* Quote Text */}
          <p className="text-xs text-gray-300 leading-relaxed font-sans max-w-[240px]">
            From the initial consultation to the final resolution, their professionalism and dedication were evident. They kept me informed every step of the way and fought tirelessly to protect my rights.
          </p>
        </div>
        
        {/* Card Footer Details */}
        <div className="w-full flex flex-col items-center mt-6">
          {/* Rating Stars */}
          <div className="flex space-x-1 text-[#EAA33F] text-xs mb-4">
            {Array(5).fill(0).map((_, i) => (
              <svg key={i} xmlns="http://w3.org" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            ))}
          </div>
          {/* User Meta Info */}
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 rounded-full border border-[#EAA33F]/50 flex items-center justify-center text-[#EAA33F]">
              <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div>
              <h4 className="text-sm font-serif font-bold text-[#EAA33F] tracking-wide">John D.</h4>
              <p className="text-[10px] text-gray-400 font-sans mt-0.5">Family Law Client</p>
            </div>
          </div>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="bg-[#0A1E36]/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/40 flex flex-col justify-between items-center text-center min-h-[440px] hover:border-[#EAA33F]/30 transition-all duration-300">
        <div className="flex flex-col items-center w-full">
          <span className="text-4xl font-serif text-[#EAA33F] font-bold leading-none mb-2">“</span>
          <div className="w-8 h-[1px] bg-gray-700/60 mb-6"></div>
          <p className="text-xs text-gray-300 leading-relaxed font-sans max-w-[240px]">
            Their attention to detail and strategic approach were instrumental in achieving a favorable outcome. I am forever grateful for their hard work and commitment.
          </p>
        </div>
        
        <div className="w-full flex flex-col items-center mt-6">
          <div className="flex space-x-1 text-[#EAA33F] text-xs mb-4">
            {Array(5).fill(0).map((_, i) => (
              <svg key={i} xmlns="http://w3.org" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            ))}
          </div>
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 rounded-full border border-[#EAA33F]/50 flex items-center justify-center text-[#EAA33F]">
              <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div>
              <h4 className="text-sm font-serif font-bold text-[#EAA33F] tracking-wide">Maria S.</h4>
              <p className="text-[10px] text-gray-400 font-sans mt-0.5">Criminal Defense Client</p>
            </div>
          </div>
        </div>
      </div>

      {/* CARD 3 */}
      <div className="bg-[#0A1E36]/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/40 flex flex-col justify-between items-center text-center min-h-[440px] hover:border-[#EAA33F]/30 transition-all duration-300">
        <div className="flex flex-col items-center w-full">
          <span className="text-4xl font-serif text-[#EAA33F] font-bold leading-none mb-2">“</span>
          <div className="w-8 h-[1px] bg-gray-700/60 mb-6"></div>
          <p className="text-xs text-gray-300 leading-relaxed font-sans max-w-[240px]">
            They fought for my right to fair compensation and kept me informed throughout the process. Their expertise in personal injury law made a significant difference in my recovery.
          </p>
        </div>
        
        <div className="w-full flex flex-col items-center mt-6">
          <div className="flex space-x-1 text-[#EAA33F] text-xs mb-4">
            {Array(5).fill(0).map((_, i) => (
              <svg key={i} xmlns="http://w3.org" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            ))}
          </div>
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 rounded-full border border-[#EAA33F]/50 flex items-center justify-center text-[#EAA33F]">
              <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div>
              <h4 className="text-sm font-serif font-bold text-[#EAA33F] tracking-wide">Alex R.</h4>
              <p className="text-[10px] text-gray-400 font-sans mt-0.5">Personal Injury Client</p>
            </div>
          </div>
        </div>
      </div>

    </div>

    {/* Right Arrow Button */}
    <button className="absolute right-[-20px] md:right-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-gray-600/60 flex items-center justify-center text-white hover:bg-[#EAA33F] hover:border-transparent hover:text-[#051429] transition-all z-20 group">
      <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><polyline points="9 18 15 12 9 6"/></svg>
    </button>

  </div>

  {/* Carousel Indicator Control Dots */}
  <div className="flex items-center justify-center space-x-2.5 mt-12 relative z-10">
    <span className="w-2 h-2 border border-[#EAA33F] rounded-full cursor-pointer hover:bg-[#EAA33F]/40 transition-colors"></span>
    <span className="w-2.5 h-2.5 bg-[#EAA33F] rounded-full cursor-pointer"></span>
    <span className="w-2 h-2 border border-[#EAA33F] rounded-full cursor-pointer hover:bg-[#EAA33F]/40 transition-colors"></span>
  </div>

</section>
<section className="bg-[#FAF9F6] py-20 px-6 max-w-7xl mx-auto font-sans">
  {/* Header */}
  <div className="text-center mb-16 flex flex-col items-center space-y-4">
    <div className="flex items-center space-x-2 text-[#EAA33F] text-xs font-semibold uppercase tracking-widest">
      <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
      <span>Our Blog</span>
      <span className="w-5 h-[1px] bg-[#EAA33F]"></span>
    </div>
    <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0E2238]">Latest News & Articles</h2>
    <div className="w-12 h-[1px] bg-[#EAA33F]" />
  </div>

  {/* Cards Grid */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[
      { day: "20", month: "Jun", title: "How Select Appropriate Attorney for Your Case?" },
      { day: "25", month: "Feb", title: "A case study where you successfully negotiated" },
      { day: "27", month: "Nov", title: "One of the most effective lawyer blog topic" }
    ].map((post, i) => (
      <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 flex flex-col justify-between group min-h-[500px]">
        <div>
          {/* Image & Floating Date Box */}
          <div className="h-56 w-full relative bg-slate-900 overflow-hidden">
            <img src={`/path-to-blog${i+1}.jpg`} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute top-4 left-4 bg-white rounded-xl py-2 px-3 text-center shadow-md flex flex-col items-center min-w-[54px]">
              <span className="text-xl font-serif font-bold text-[#0E2238] leading-none">{post.day}</span>
              <span className="text-[10px] font-bold text-[#EAA33F] uppercase tracking-wider mt-1">{post.month}</span>
            </div>
          </div>

          {/* Text Content */}
          <div className="p-6 md:p-8">
            <div className="flex items-center space-x-4 text-gray-400 text-xs font-medium mb-4">
              <span className="flex items-center space-x-1"><span className="text-[#EAA33F]">👤</span> Admin</span>
              <span>|</span>
              <span className="flex items-center space-x-1"><span className="text-[#EAA33F]">💬</span> 02 Comments</span>
            </div>
            <h3 className="text-xl font-serif font-bold text-[#0E2238] mb-3 leading-snug group-hover:text-[#EAA33F] transition-colors">
              {post.title}
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Lawyer texting is a way for lawyers to communicate with clients using text messages.
            </p>
          </div>
        </div>

        {/* Read More Link */}
        <div className="px-6 md:px-8 pb-8">
          <a href="#" className="inline-flex items-center space-x-2 text-xs font-bold text-[#EAA33F] uppercase tracking-wider group-hover:underline">
            <span>Read More</span>
            <span>→</span>
          </a>
        </div>
      </div>
    ))}
  </div>
</section>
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


   </div>
  );
}