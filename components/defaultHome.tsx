// "use client";

// import { useState } from "react";
// import HomePage from "@/components/homeC";
// import PracticeArea from "@/components/practice-area";
// import Pages from "@/components/pages";
// import About from "@/components/about";
// import Blog from "@/components/blog";
// import Contact from "@/components/contact";
// import Dropdown from "@/components/dropDown";

// export default function DefaultHome() {

//   const [currentPage, setCurrentPage] = useState("home");

//   const renderPage = () => {
//     switch(currentPage){
//       case "home": return <HomePage/>;
//       case "practice": return <PracticeArea/>;
//       case "pages": return <Pages/>;
//       case "about": return <About/>;
//       case "blog": return <Blog/>; 
//       case "contact": return <Contact/>;
//       default: return <HomePage/>;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col">
//       {/* Top Navigation Bar with Logo */}
//       <header className="bg-slate-900 shadow-md sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
//           {/* Logo (Clicking it resets view to Home) */}
//           <div 
//             onClick={() => setCurrentPage("home")} 
//             className="cursor-pointer flex items-center"
//           >
//             <img 
//               src="https://cssfounder.us/css106/theme/professional-services/law-firm/02/img/logo.png" 
//               alt="Law Firm Logo" 
//               className="h-10 w-auto object-contain" 
//             />
//           </div>

//           {/* Navigation Menu (Removed 'hidden md:' so it is always visible and readable) */}
//           <nav className="flex items-center space-x-6">
//             <button 
//               onClick={() => setCurrentPage("home")}
//               className={`text-base font-semibold transition-colors ${
//                 currentPage === "home" 
//                   ? "text-amber-400 underline underline-offset-8" 
//                   : "text-white hover:text-amber-300"
//               }`}
//             >
//               Home
//             </button>
//             <Dropdown/>
//             <button 
//               onClick={() => setCurrentPage("practice")}
//               className={`text-base font-semibold transition-colors ${
//                 currentPage === "practice" 
//                   ? "text-amber-400 underline underline-offset-8" 
//                   : "text-white hover:text-amber-300"
//               }`}
//             >
//               Practice Area
//             </button>
//             <button 
//               onClick={() => setCurrentPage("pages")}
//               className={`text-base font-semibold transition-colors ${
//                 currentPage === "pages" 
//                   ? "text-amber-400 underline underline-offset-8" 
//                   : "text-white hover:text-amber-300"
//               }`}
//             >
//               Pages
//             </button>
//             <button 
//               onClick={() => setCurrentPage("about")}
//               className={`text-base font-semibold transition-colors ${
//                 currentPage === "about" 
//                   ? "text-amber-400 underline underline-offset-8" 
//                   : "text-white hover:text-amber-300"
//               }`}
//             >
//               About
//             </button>
//             <button 
//               onClick={() => setCurrentPage("blog")}
//               className={`text-base font-semibold transition-colors ${
//                 currentPage === "blog" 
//                   ? "text-amber-400 underline underline-offset-8" 
//                   : "text-white hover:text-amber-300"
//               }`}
//             >
//               Blog
//             </button>
//             <button 
//               onClick={() => setCurrentPage("contact")}
//               className={`text-base font-semibold transition-colors ${
//                 currentPage === "contact" 
//                   ? "text-amber-400 underline underline-offset-8" 
//                   : "text-white hover:text-amber-300"
//               }`}
//             >
//               Contact
//             </button>
//           </nav>

//           {/* CTA Button */}
//           <div>
//             <button 
//               onClick={() => setCurrentPage("contact")}
//               className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-5 py-2.5 rounded shadow transition"
//             >
//               Free Consultation
//             </button>
//           </div>

//         </div>
//       </header>

//       {/* Main Content Area (Swaps based on state) */}
//       <main className="flex-grow">
//         {renderPage()}
//       </main>

//       {/* Simple Footer */}
//       <footer className="bg-slate-950 text-white py-8 text-center border-t border-slate-800">
//         <p className="text-sm text-slate-400">© 2026 Law Firm Template. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// }