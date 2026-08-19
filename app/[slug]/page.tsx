import AboutPage from "@/components/about";
import WhyChooseUs from "@/components/whyChooseus";
import OurApprach from "@/components/ourAppraoch";
import Services from "@/components/services";
import OurTeams from "@/components/OurTeam";
import Industries from "@/components/industries";
import CaseStudies from "@/components/caseStudies";
import Blog from "@/components/blog";
import LegalUpdate from "@/components/legalUpdate";
import NewsMedia from "@/components/newsMedia";
import Events from "@/components/events";
import Publications from "@/components/publications";
import AwarsAndRecog from "@/components/awardsAndReco";
import Testinomials from "@/components/testinomials";
import FAQ from "@/components/FAQ";
import Clinet from "@/components/clinets";
import Career from "@/components/career";
import JobDetail from "@/components/jobDetail";
import OfficeLocation from "@/components/officeLocations";
import Contact from "@/components/contact";
import BookConsultation from "@/components/bookConsultations";
import PrivacyPolicy from "@/components/privacyPolicy";
import TermsandCon from "@/components/termsAndCon";
import SiteMap from "@/components/sitemap";
import NotFound from "@/components/404page";

const componentMap: Record<string, React.ComponentType> = {
  'about-us': AboutPage,
  'why-choose-us': WhyChooseUs,
  'our-approach': OurApprach,
  'services': Services,
  'our-team': OurTeams,
  'industries': Industries,
  'case-studies': CaseStudies,
  'blog': Blog,
  'legal-updates': LegalUpdate,
  'news-and-media': NewsMedia,
  'events': Events,
  'publications': Publications,
  'awards-and-recognition': AwarsAndRecog,
  'testimonials': Testinomials,
  'faqs': FAQ,
  'clients': Clinet,
  'careers': Career,
  'job-details': JobDetail,
  'office-locations': OfficeLocation,
  'contact-us': Contact,
  'book-consultation': BookConsultation,
  'privacy-policy': PrivacyPolicy,
  'terms-and-conditions': TermsandCon,
  'sitemap': SiteMap,
};
type Props = {
  params: Promise<{ slug: string }>;
};

export default async function DynamicPage({ params }: Props) {
  const { slug } = await params;
  
  // Find the matching component based on the URL slug
  const SelectedComponent = componentMap[slug];

  // If the URL doesn't match any component, show the Next.js 404 page
  if (!SelectedComponent) {
    NotFound();
  }

  return (
    <main className="min-h-screen p-4">
      <SelectedComponent />
    </main>
  );
}