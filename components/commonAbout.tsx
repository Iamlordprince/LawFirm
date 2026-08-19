import Footer from '@/components/footer';
//import DefaultHome from '@/components/defaultHome';
export default function CommonAbout(){
    return(
        <div>
          
            <section className="bg-[#F9F9F9] py-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
    
    {/* Left Column: Image Container */}
    <div className="w-full h-full min-h-[450px] lg:min-h-[600px] relative rounded-lg overflow-hidden shadow-md">
      {/* 
        Replace '/path-to-your-image.jpg' with your actual image path. 
        Using standard HTML <img> for quick implementation, but you can swap with Next.js <Image /> 
      */}
      <img 
        src="/about-us.jpg" 
        alt="Law library with scale and gavel" 
        className="w-full h-full object-cover absolute inset-0"
      />
    </div>

    {/* Right Column: Content Area */}
    <div className="flex flex-col space-y-6">
      
      {/* Small Upper Tagline */}
      <div className="flex items-center space-x-2 text-[#EAA33F] text-xs font-semibold uppercase tracking-wider">
        <span className="w-4 h-[1px] bg-[#EAA33F]"></span>
        <span>About Us</span>
      </div>

      {/* Main Heading */}
      <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0E2238] leading-tight">
        We Are Here To Fight <br />
        Against <span className="text-[#EAA33F]">Any Violence</span>
      </h2>

      {/* Golden Horizontal Accent Line */}
      <div className="w-12 h-[2px] bg-[#EAA33F]"></div>

      {/* Main Narrative Paragraph */}
      <p className="text-sm text-gray-600 leading-relaxed max-w-xl">
        Our attorneys are the cornerstone of our commitment to providing exceptional legal services. Each member of our team brings a wealth of experience, specialized knowledge, and a deep dedication to achieving the best outcomes for our clients. We pride ourselves on our collaborative approach, ensuring that every case benefits from the collective expertise of our diverse legal team.
      </p>

      {/* List Sub-sections with Left Vertical Line */}
      <div className="border-l border-gray-200 pl-6 space-y-8 my-4">
        
        {/* Sub-item 1: Professional Liability */}
        <div className="flex items-start space-x-4">
          {/* Circular Gold Icon Wrapper */}
          <div className="w-14 h-14 rounded-full border border-[#EAA33F] flex items-center justify-center flex-shrink-0 text-[#EAA33F]">
            {/* Scale Icon */}
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>
            </svg>
          </div>
          <div>
            <h4 className="text-lg font-serif font-semibold text-[#0E2238] mb-1">
              Professional Liability
            </h4>
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              Our experienced attorneys provide reliable representation to protect your rights and minimize legal risks.
            </p>
          </div>
        </div>

        {/* Sub-item 2: Legal Protection */}
        <div className="flex items-start space-x-4">
          {/* Circular Gold Icon Wrapper */}
          <div className="w-14 h-14 rounded-full border border-[#EAA33F] flex items-center justify-center flex-shrink-0 text-[#EAA33F]">
            {/* Gavel Icon */}
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <path d="m14 13-5 5 2 2 5-5-2-2z"/><path d="m10 9-5 5 2 2 5-5-2-2z"/><path d="m17 2-3 3 5 5 3-3-5-5z"/><path d="M2 22h8"/>
            </svg>
          </div>
          <div>
            <h4 className="text-lg font-serif font-semibold text-[#0E2238] mb-1">
              Legal Protection
            </h4>
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              We are dedicated to defending your interests and ensuring you receive the justice you deserve.
            </p>
          </div>
        </div>

      </div>

      {/* Action Button */}
      <div className="pt-2">
        <button className="bg-[#EAA33F] hover:bg-[#d49133] text-white text-xs font-semibold tracking-wider uppercase py-4 px-6 flex items-center space-x-3 transition-colors duration-300 rounded-sm">
          <span>More About Us</span>
          {/* Arrow Right Icon */}
          <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>

    </div>

  </div>
</section>
        </div>
    )
}