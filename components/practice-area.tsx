import Footer from "@/components/footer";
export default function PracticeArea() {
  const practices = [
    {
      title: "Corporate Law",
      description: "Expert legal counsel for businesses, startups, mergers and acquisitions, and corporate governance.",
      icon: "⚖️",
    },
    {
      title: "Family Law",
      description: "Compassionate guidance through divorce, child custody, adoption, and spousal support matters.",
      icon: "👨‍👩‍👧",
    },
    {
      title: "Personal Injury",
      description: "Aggressive advocacy to secure maximum compensation for accidents, medical malpractice, and injuries.",
      icon: "🛡️",
    },
    {
      title: "Criminal Defense",
      description: "Protecting your rights and freedom with strategic defense strategies for federal and state charges.",
      icon: "⚖️",
    },
    {
      title: "Real Estate Law",
      description: "Comprehensive assistance with commercial and residential transactions, zoning, and disputes.",
      icon: "🏢",
    },
    {
      title: "Employment Law",
      description: "Defending employee rights against wrongful termination, discrimination, and wage disputes.",
      icon: "🤝",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header Banner */}
      <div className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Our Practice Areas</h1>
        <p className="text-slate-400 max-w-2xl mx-auto px-4">
          We provide specialized legal services with a commitment to excellence, protecting your rights and interests every step of the way.
        </p>
      </div>

      {/* Practice Areas Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practices.map((practice, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="text-4xl mb-4">{practice.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{practice.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{practice.description}</p>
              </div>
              <a 
                href="#contact" 
                className="text-amber-600 hover:text-amber-700 font-semibold inline-flex items-center gap-1 transition"
              >
                Learn More &rarr;
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-slate-100 py-12 border-t border-gray-200 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-3">Unsure which practice area your case falls under?</h2>
        <p className="text-gray-600 mb-6">Schedule a consultation with our experienced legal team today.</p>
        <a 
          href="#contact" 
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-6 py-3 rounded shadow transition"
        >
          Get Free Consultation
        </a>
      </div>
      <Footer/>
    </div>
  );
}