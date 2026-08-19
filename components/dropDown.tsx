'use client';

import React, { useState, useRef } from 'react';
import { ChevronDown } from 'lucide-react'; 
import Link from 'next/link';

export default function NavbarDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Open menu instantly on hover
  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  // Close menu after a 500-millisecond delay when leaving
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 500); // 500ms delay
  };

  return (
    <div 
      className="relative inline-block text-left z-50"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      
      {/* Trigger Button */}
      <button 
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors focus:outline-none"
      >
        <span></span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu Container */}
      {isOpen && (
        <div className="absolute left-0 mt-2 w-56 origin-top-left rounded-md bg-[#0c101d] border border-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          {/* Scrollable container with fixed height limit */}
          <div 
            className="py-1 max-h-80 overflow-y-auto custom-scrollbar" 
            role="menu" 
            aria-orientation="vertical"
          >
            <Link href="/about-us" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">About Us</Link>
            <Link href="/why-choose-us" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Why Choose us</Link>
            <Link href="/our-approach" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Our Approach</Link>
            <Link href="/services" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Services</Link>
            <Link href="/our-team" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Our Team</Link>
            <Link href="/industries" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Industries</Link>
            <Link href="/case-studies" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Case Studies</Link>
            <Link href="/blog" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Blog</Link>
            <Link href="/legal-updates" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Legal Update</Link>
            <Link href="/news-and-meida" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">News and Media</Link>
            <Link href="/events" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Events</Link>
            <Link href="/publications" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Publication</Link>
            <Link href="/awards-and-recognition" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Awards and Recognition</Link>
            <Link href="/testimonials" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Testimonials</Link>
            <Link href="/faqs" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">FAQs</Link>
            <Link href="/clients" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Client</Link>
            <Link href="/careers" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Careers</Link>
            <Link href="/job-details" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Job Details</Link>
            <Link href="/office-locations" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Office Locations</Link>
            <Link href="/contac-ust" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Contact Us</Link>
            <Link href="/book-consultation" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Book Consultation</Link>
            <Link href="/privacy-policy" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Terms and Conditions</Link>
            <Link href="/sitemap" className="block px-4 py-2 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors" role="menuitem">Sitemap</Link>
          </div>
        </div>
      )}
    </div>
  );
}
