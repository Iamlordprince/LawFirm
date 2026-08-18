import Link from 'next/link';

interface DropdownProps {
  label: string;
  items: { label: string; href: string }[];
}

export default function DropdownMenu({ label, items }: DropdownProps) {
  return (
    <li className="relative group py-2">
      {/* Trigger Link */}
      <Link 
        href="#" 
        className="hover:text-[#EAA33F] text-white flex items-center space-x-1 font-medium transition-colors"
      >
        <span>{label}</span>
        <span className="text-[10px] group-hover:rotate-180 transition-transform duration-200">▼</span>
      </Link>

      {/* Hover Dropdown Panel */}
      <div className="absolute left-0 top-full pt-2 w-52 hidden group-hover:block z-50">
        <div className="bg-white text-slate-800 rounded-xl shadow-xl border border-gray-100 overflow-hidden flex flex-col py-1.5">
          {items.map((item, idx) => (
            <Link 
              key={idx} 
              href={item.href} 
              className="px-5 py-3 text-xs font-semibold hover:bg-amber-50 hover:text-[#EAA33F] transition-colors border-b border-gray-50 last:border-b-0"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </li>
  );
}
