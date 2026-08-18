import Footer from "@/components/footer"
export default function Pages() {
  const firmPages = [
    {
      title: "Meet Our Attorneys",
      description: "Explore the credentials, background, and bar admissions of our experienced legal counsel.",
      icon: "⚖️",
      tag: "Team",
    },
    {
      title: "Client Testimonials",
      description: "Read reviews and success stories from clients who trusted us with their legal representation.",
      icon: "⭐",
      tag: "Reviews",
    },
    {
      title: "Frequently Asked Questions",
      description: "Get answers to common legal questions regarding consultations, retainers, and court processes.",
      icon: "❓",
      tag: "Help",
    },
    {
      title: "Case Results & Settlements",
      description: "An overview of our track record in securing favorable verdicts and settlements for our clients.",
      icon: "📊",
      tag: "Results",
    },
    {
      title: "Careers at Justice Law",
      description: "Join our expanding team of attorneys, paralegals, and legal support professionals.",
      icon: "💼",
      tag: "Join Us",
    },
    {
      title: "Privacy & Legal Disclaimer",
      description: "Review our website terms of use, attorney advertising disclaimers, and data privacy policies.",
      icon: "📜",
      tag: "Legal",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header Banner */}
      <div className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Firm Directory & Resources</h1>
        <p className="text-slate-400 max-w-2xl mx-auto px-4">
          Explore additional resources, learn more about our team's credentials, and read client feedback.
        </p>
      </div>

      {/* Pages Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {firmPages.map((page, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-4xl">{page.icon}</span>
                  <span className="bg-slate-100 text-slate-800 text-xs font-semibold px-2.5 py-1 rounded">
                    {page.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{page.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{page.description}</p>
              </div>
              <button 
                onClick={() => alert(`Navigating to ${page.title}`)}
                className="text-amber-600 hover:text-amber-700 font-semibold inline-flex items-center gap-1 transition text-left"
              >
                View Page &rarr;
              </button>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </div>
  );
}