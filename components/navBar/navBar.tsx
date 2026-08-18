import Link from 'next/link';
import DropdownMenu from '@/components/navBar/dropDown';

export default function Navbar() {
  // Navigation Menu Data Arrays
  const homeOptions = [
    { label: "Law Firm Landing", href: "/" },
    { label: "Corporate Showcase", href: "/corporate" },
    { label: "Appointment Form", href: "/consultation" }
  ];


  return (
    <nav className="bg-[#051429] text-white py-4 px-6 md:px-12 border-b border-slate-900 sticky top-0 z-50 shadow-md font-sans">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo Layout */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-full border border-[#EAA33F] flex items-center justify-center font-serif font-bold text-lg bg-[#051A34]">
            LJ
          </div>
          <div>
            <div className="text-lg font-serif font-bold tracking-wider leading-none">LAW JUSTICE</div>
            <div className="text-[9px] tracking-widest text-[#EAA33F] uppercase font-bold mt-1">LAW FIRM</div>
          </div>
        </Link>

        {/* Global Navigation Center Links */}
        <ul className="flex items-center space-x-8">
          {/* Reusable Dropdowns */}
          <DropdownMenu label="Home" items={homeOptions} />
          
          {/* Standard Navigation Links */}
          <li className="py-2">
            <Link href="/about" className="hover:text-[#EAA33F] font-medium transition-colors">
              About Us
            </Link>
          </li>
          <li className="py-2">
            <Link href="/contact" className="hover:text-[#EAA33F] font-medium transition-colors">
              Contact Us
            </Link>
          </li>
        </ul>

        {/* Header Action Button */}
        <div className="hidden md:block">
          <Link 
            href="/contact" 
            className="border border-[#EAA33F] hover:bg-[#EAA33F] hover:text-[#051429] text-[#EAA33F] text-xs font-semibold uppercase tracking-wider py-2.5 px-5 rounded-lg transition-all duration-200"
          >
            Free Consultation
          </Link>
        </div>

      </div>
    </nav>
  );
}
