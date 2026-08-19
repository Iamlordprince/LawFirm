import Link from "next/link";
import Footer from "@/components/footer";
//import DefaultHome from '@/components/defaultHome';
export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent. We will contact you shortly.");
  };

  return (
    <div>
      
        <section className="relative w-full h-[300px] md:h-[350px] flex items-center justify-center overflow-hidden font-sans">
  
  {/* 1. Background Image Window */}
  {/* Replace '/path-to-court-scales.jpg' with your actual image route */}
  <img 
    src="/contact.jpg" 
    alt="Contact Us Banner Background" 
    className="absolute inset-0 w-full h-full object-cover object-center"
  />

  {/* 2. Linear Gradient Deep Blue Layer Overlay */}
  {/* Pushes a deep navy shade on top to match the site aesthetic and guarantee legible contrast */}
  <div className="absolute inset-0 bg-gradient-to-b from-[#031124]/70 via-[#031124]/85 to-[#051429]"></div>

  {/* 3. Center Aligned Content Container */}
  <div className="relative z-10 text-center px-6 flex flex-col items-center space-y-4">
    
    {/* Page Header Title */}
    <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#EAA33F] tracking-wide drop-shadow-md">
      Contact Us
    </h1>

    {/* Breadcrumbs Navigation Route */}
    <nav className="flex items-center space-x-2 text-sm font-medium tracking-wide">
      {/* Home Route Node */}
      <a 
        href="/" 
        className="flex items-center space-x-1.5 text-white hover:text-[#EAA33F] transition-colors duration-200"
      >
        {/* Simple Home Icon SVG */}
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
        <span>Home</span>
      </a>

      {/* Path Arrow Divider */}
      <span className="text-[#EAA33F] text-xs font-bold font-mono">❯</span>

      {/* Current Active Location Page String */}
      <span className="text-[#EAA33F]">
        Contact Us
      </span>
    </nav>

  </div>
</section>

<section className="bg-white py-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans">
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
    
    {/* 1. Left Grid Side: Form Processing Container (2/3 width) */}
    <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
      <h2 className="text-3xl font-serif font-bold text-[#0E2238] mb-2">Send Us a Message</h2>
      <p className="text-xs text-gray-500 mb-8">Fill out the form below and our team will get back to you shortly.</p>
      
      <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
        {/* Full Name & Email Fields Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold text-[#0E2238]">Full Name <span className="text-red-500">*</span></label>
            <input type="text" placeholder="Enter your full name" className="w-full text-xs p-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#EAA33F] transition-colors" required />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold text-[#0E2238]">Email Address <span className="text-red-500">*</span></label>
            <input type="email" placeholder="Enter your email address" className="w-full text-xs p-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#EAA33F] transition-colors" required />
          </div>
        </div>

        {/* Phone Number & Subject Dropdown Fields Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold text-[#0E2238]">Phone Number <span className="text-red-500">*</span></label>
            <input type="tel" placeholder="Enter your phone number" className="w-full text-xs p-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#EAA33F] transition-colors" required />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold text-[#0E2238]">Subject <span className="text-red-500">*</span></label>
            <div className="relative">
              <select className="w-full text-xs p-3.5 border border-gray-200 rounded-xl appearance-none bg-white focus:outline-none focus:border-[#EAA33F] transition-colors text-gray-400" required>
                <option value="">Select a subject</option>
                <option value="consultation">Legal Consultation</option>
                <option value="case-inquiry">Case Inquiry</option>
                <option value="other">Other Matter</option>
              </select>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-[10px]">▼</span>
            </div>
          </div>
        </div>

        {/* Dynamic Query Description Input */}
        <div className="flex flex-col space-y-2">
          <label className="text-xs font-bold text-[#0E2238]">How can we help you? <span className="text-red-500">*</span></label>
          <input type="text" placeholder="Briefly describe your query" className="w-full text-xs p-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#EAA33F] transition-colors" required />
        </div>

        {/* Large Text Area Message Block */}
        <div className="flex flex-col space-y-2">
          <label className="text-xs font-bold text-[#0E2238]">Your Message <span className="text-red-500">*</span></label>
          <textarea rows={5} placeholder="Write your message here..." className="w-full text-xs p-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#EAA33F] transition-colors resize-none" required></textarea>
        </div>

        {/* Interactive Submit Layout Row */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button type="submit" className="w-full sm:w-auto bg-[#031124] hover:bg-[#EAA33F] hover:text-[#031124] text-white text-xs font-bold uppercase tracking-wider py-4 px-6 flex items-center justify-center space-x-3 transition-colors duration-200 rounded-xl shadow-md">
            <span>Send Message</span>
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
          
          <div className="flex items-center space-x-2 text-[11px] text-gray-400">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            <span>Your information is safe with us.</span>
          </div>
        </div>
      </form>
    </div>

    {/* 2. Right Grid Side: Brand Contact Directory (1/3 width) */}
    <div className="bg-[#0A1E36] rounded-2xl p-8 text-white flex flex-col space-y-6 shadow-xl min-h-full">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-2">Get in Touch</h2>
        <div className="w-8 h-[2px] bg-[#EAA33F] mb-4"></div>
        <p className="text-xs text-gray-300 leading-relaxed">Choose the most convenient way to reach out to us. We are committed to providing you with the best legal assistance.</p>
      </div>

      <div className="w-full h-[1px] bg-slate-800/60" />

      {/* Corporate Meta Directories Loop */}
      <div className="space-y-6">
        {/* Head Office Address Row */}
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center flex-shrink-0 text-[#EAA33F] bg-[#031124]">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Head Office</h4>
            <p className="text-xs text-gray-300 leading-relaxed font-medium">N-45, Connaught Place,<br />New Delhi – 110001, India</p>
          </div>
        </div>

        {/* Hotlines Phone Entry Row */}
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center flex-shrink-0 text-[#EAA33F] bg-[#031124]">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Phone</h4>
            <div className="text-xs text-gray-300 font-medium space-y-1">
              <p>+91 11 4356 0000</p>
              <p>+91 11 4356 0001</p>
            </div>
          </div>
        </div>

        {/* Inboxes Mail Row */}
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center flex-shrink-0 text-[#EAA33F] bg-[#031124]">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Email</h4>
            <div className="text-xs text-gray-300 font-medium space-y-1">
              <p>info@lawfirm.com</p>
              <p>consult@lawfirm.com</p>
            </div>
          </div>
        </div>

        {/* Working Operational Hours Row */}
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center flex-shrink-0 text-[#EAA33F] bg-[#031124]">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Working Hours</h4>
            <div className="text-xs text-gray-300 font-medium space-y-0.5">
              <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  </div>
</section>
<section className="bg-white py-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans">
  
  {/* Section Header Text Layout */}
  <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4">
    <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0E2238] leading-tight">
      Our Offices
    </h2>
    {/* Elegant Line Break Accent */}
    <div className="flex items-center space-x-1.5 py-1">
      <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
      <span className="w-12 h-[1px] bg-[#EAA33F]"></span>
      <span className="w-1.5 h-1.5 bg-[#EAA33F] rotate-45"></span>
    </div>
  </div>

  {/* Main 2-Column Split: Interactive Map Graphics Left, Listings Info Cards Right */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
    
    {/* Left Column Container: Interactive Vector Office Location Map */}
    <div className="bg-[#EDF2F7]/50 rounded-2xl p-4 md:p-8 flex items-center justify-center border border-gray-100/60 shadow-sm relative min-h-[400px] md:min-h-[500px]">
      {/* 
        Replace '/path-to-india-locations-map.png' with your actual map graphic.
        Absolute pinpoint markers can be laid over dynamically if using relative coordinates.
      */}
      <img 
        src="/map.jpg" 
        alt="Regional Law Office Network Locations Map" 
        className="w-full h-auto max-h-[4600px] object-contain drop-shadow-md"
      />
    </div>

    {/* Right Column Container: Individual Office Directory Card Array */}
    <div className="flex flex-col space-y-4">
      {[
        {
          city: "Delhi",
          address: "N-45, Connaught Place, New Delhi – 110001",
          phone: "+91 11 4356 0000",
          email: "delhi@lawfirm.com"
        },
        {
          city: "Mumbai",
          address: "21st Floor, One BKC, Bandra Kurla Complex, Mumbai – 400051",
          phone: "+91 22 4356 0000",
          email: "mumbai@lawfirm.com"
        },
        {
          city: "Bangalore",
          address: "Prestige Meridian II, Level 15, No. 30, M.G. Road, Bangalore – 560001",
          phone: "+91 80 4356 0000",
          email: "bangalore@lawfirm.com"
        },
        {
          city: "Chennai",
          address: "Level 10, DLF Commander Tower, No. 8, Anna Salai, Chennai – 600002",
          phone: "+91 44 4356 0000",
          email: "chennai@lawfirm.com"
        }
      ].map((office, idx) => (
        <div 
          key={idx} 
          className="bg-white rounded-xl border border-gray-100 p-5 md:p-6 shadow-sm hover:shadow-md hover:border-amber-200/50 flex items-start space-x-5 transition-all duration-300 group"
        >
          {/* Office Building Minimalist Monoline SVG Graphic Wrapper */}
          <div className="w-12 h-12 rounded-lg border border-amber-100 bg-amber-50/30 flex items-center justify-center flex-shrink-0 text-[#EAA33F]">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
              <path d="M3 21h18M3 10h18M5 21V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14M9 15h2v2H9v-2zm4 0h2v2h-2v-2zm-4-4h2v2H9v-2zm4 0h2v2h-2v-2z"/>
            </svg>
          </div>

          {/* Directory Contact Content Specifications */}
          <div className="flex-grow space-y-2 text-xs">
            <h3 className="text-base font-serif font-bold text-[#0E2238] group-hover:text-[#EAA33F] transition-colors duration-200">
              {office.city}
            </h3>
            
            <p className="text-gray-500 font-medium leading-relaxed max-w-sm">
              {office.address}
            </p>
            
            {/* Phone Number & Email Address Subrow Metadata */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-gray-400 pt-1">
              <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="flex items-center space-x-1.5 hover:text-[#EAA33F] transition-colors">
                <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 text-[#EAA33F]"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span className="font-semibold">{office.phone}</span>
              </a>
              <a href={`mailto:${office.email}`} className="flex items-center space-x-1.5 hover:text-[#EAA33F] transition-colors">
                <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 text-[#EAA33F]"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <span className="font-semibold">{office.email}</span>
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>

  </div>
</section>

<Footer/>


    </div>
  );
}