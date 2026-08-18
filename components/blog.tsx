import Footer from "@/components/footer"
export default function Blog() {
  const articles = [
    {
      title: "Understanding Your Rights After a Workplace Injury",
      date: "May 14, 2026",
      category: "Personal Injury",
      excerpt: "Discover the critical steps you need to take immediately following an accident at work to protect your compensation claims.",
      readTime: "4 min read"
    },
    {
      title: "Key Legal Considerations for Startup Founders in 2026",
      date: "April 28, 2026",
      category: "Corporate Law",
      excerpt: "From founder vesting schedules to intellectual property protection, avoid these common legal pitfalls when launching your business.",
      readTime: "6 min read"
    },
    {
      title: "Navigating Child Custody Agreements: What Judges Look For",
      date: "April 10, 2026",
      category: "Family Law",
      excerpt: "An overview of the core factors family courts evaluate when determining the best interests of the child in custody disputes.",
      readTime: "5 min read"
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header Banner */}
      <div className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Legal Insights & News</h1>
        <p className="text-slate-400 max-w-2xl mx-auto px-4">
          Stay informed with expert commentary, legal guides, and updates from our attorneys.
        </p>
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
                <div className="bg-slate-100 h-48 w-full flex items-center justify-center text-slate-400 font-medium">
                  Article Banner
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