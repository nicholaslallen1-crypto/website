import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Legal & Disclosures", description: "Legal information, AI research disclosures and privacy information for Allen & Cooper." };

export default function Legal() {
  return (
    <>
      <PageHero eyebrow="LEGAL & DISCLOSURES" title="Clear boundaries for serious work." description="The website describes Allen & Cooper&apos;s current AI research, workflow automation and consultancy proposition. It does not advertise regulated investment services as currently available." />
      <section className="section"><div className="container legal-layout"><aside className="legal-menu"><a href="#company">Company information</a><a href="#research">Research disclosures</a><a href="#privacy">Privacy</a><a href="#cookies">Cookies</a><a href="#terms">Website terms</a></aside><div className="legal-copy">
        <div className="legal-warning"><strong>Important:</strong> This website is general information about Allen & Cooper. It is not an offer, solicitation, personal recommendation or instruction to transact.</div>
        <section id="company"><h2>Company information</h2><p>Legal entity: Allen & Cooper Ltd.</p><p>Company number: {site.companyNumber}</p><p>Registered office: {site.registeredOffice}</p><p>Current public positioning: AI research, investment workflow automation and institutional consultancy. Any regulated investment advice, portfolio management or capital-management service would require separate legal, compliance and regulatory preparation.</p></section>
        <section id="research"><h2>Research disclosures</h2><p>AI-enabled outputs can be incomplete, inaccurate, stale or unsuitable for a particular purpose. They must be reviewed against the agreed sources, process and control environment before use.</p><p>Website materials do not constitute personal investment advice, a guarantee of performance, an offer of financial products or a recommendation to buy, sell or hold any security.</p></section>
        <section id="privacy"><h2>Privacy</h2><p>Information submitted through the contact form is used to respond to the enquiry and assess the requested business conversation. Do not submit confidential trading information, personal financial data or client information through this site.</p><p>Final privacy wording, retention periods and controller details should be completed against the firm&apos;s actual contact and hosting arrangements before launch.</p></section>
        <section id="cookies"><h2>Cookies and analytics</h2><p>The initial website is designed not to set marketing or analytics cookies. Hosting infrastructure may use strictly necessary technical controls.</p><p>If analytics or other non-essential tracking is introduced, this notice should be updated and consent implemented where required.</p></section>
        <section id="terms"><h2>Website terms</h2><p>Content is supplied for general informational purposes. No representation about completeness, accuracy or suitability for individual investment decisions is made.</p><p>Final terms should cover intellectual property, acceptable use, liability, jurisdiction and the firm&apos;s approved contact details.</p></section>
      </div></div></section>
    </>
  );
}


