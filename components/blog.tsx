"use client";
import Footer from "@/components/footer";
import Image from "next/image";

export default function Blog() {
  const articles = [
    {
      title: "Understanding Your Rights After a Workplace Injury",
      date: "May 14, 2026",
      category: "Personal Injury",
      excerpt: "Discover the critical steps you need to take immediately following an accident at work to protect your compensation claims.",
      readTime: "4 min read",
      image: "/blog1.jpg"
    },
    {
      title: "Key Legal Considerations for Startup Founders in 2026",
      date: "April 28, 2026",
      category: "Corporate Law",
      excerpt: "From founder vesting schedules to intellectual property protection, avoid these common legal pitfalls when launching your business.",
      readTime: "6 min read",
      image: "/blog2.jpg"
    },
    {
      title: "Navigating Child Custody Agreements: What Judges Look For",
      date: "April 10, 2026",
      category: "Family Law",
      excerpt: "An overview of the core factors family courts evaluate when determining the best interests of the child in custody disputes.",
      readTime: "5 min read",
      image: "/blog3.jpg"
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* Page Header Banner */}
      <div 
  className="relative bg-cover bg-center bg-no-repeat text-white py-16 text-center"
  style={{ backgroundImage: "url('/article.jpg')" }}
>
  {/* Dark overlay to reduce background visibility and improve text contrast */}
  <div className="absolute inset-0 bg-slate-950/75"></div>

  {/* Content wrapper needs 'relative' and 'z-10' to sit on top of the overlay */}
  <div className="relative z-10">
    <h1 className="text-4xl font-bold mb-4">Legal Insights & News</h1>
    <p className="text-slate-300 max-w-2xl mx-auto px-4">
      Stay informed with expert commentary, legal guides, and updates from our attorneys.
    </p>
  </div>
</div>

      {/* Blog Cards Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                {/* Image Banner Container */}
                <div className="relative h-48 w-full bg-slate-100">
                  <Image 
                    src={article.image} 
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
                    <span className="bg-amber-100 text-amber-800 font-semibold px-2.5 py-0.5 rounded">
                      {article.category}
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 hover:text-amber-600 transition cursor-pointer">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-0 flex justify-between items-center border-t border-gray-100 pt-4">
                <span className="text-xs text-gray-400">{article.date}</span>
                <button 
                  onClick={() => alert(`Opening article: ${article.title}`)}
                  className="text-amber-600 hover:text-amber-700 font-semibold text-sm inline-flex items-center gap-1"
                >
                  Read More &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </div>
  );
}