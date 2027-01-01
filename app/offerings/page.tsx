import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import { CTA, PageHero, SectionHeading } from "@/components/ui";
import { productTiers } from "@/lib/site";

export const metadata: Metadata = {
  title: "Offerings",
  description: "AI-powered investment research and consultancy for institutional capital managers.",
};

const currentServices = [
  { title: "AI investment research", description: "AI-assisted research workflows designed to help institutions perform defined analytical functions more economically.", points: ["Automated research and data synthesis", "Scenario analysis and monitoring", "Source-linked reporting with human review"] },
  { title: "Institutional AI consultancy", description: "Bespoke AI consultancy for hedge funds, asset managers, insurers, pension funds and other capital managers seeking to modernise research workflows.", points: ["Research workflow and cost assessment", "AI system design and integration", "Implementation planning and human oversight"] },
];

const futureServices = [
  { title: "Investment theses", description: "Potential future strategy research, including trade ideas and scenario-based theses, subject to legal and regulatory review.", points: ["Selected-asset and macro theses", "Scenario, risk and invalidation frameworks", "Monitoring and update workflows"] },
  { title: "Portfolio strategy", description: "A future capability for clients seeking multi-asset construction, risk management and portfolio-level awareness.", points: ["Model portfolios and allocation frameworks", "Position sizing, diversification and drawdown analysis", "Rebalancing and portfolio monitoring"] },
  { title: "Capital management", description: "A long-term ambition, not a current public offering. Any fund or capital-management vehicle would require full legal, compliance and regulatory preparation.", points: ["Fund structure, custody and administration", "Formal investor documentation", "Independent oversight and reporting"] },
];

export default function Offerings() {
  return (
    <>
      <PageHero eyebrow="OFFERINGS & PRODUCT ARCHITECTURE" title="A platform designed to compound." description="Allen & Cooper focuses on AI-powered research and consultancy for institutional capital managers. Future strategy capabilities remain subject to review." />
      <section className="section">
        <div className="container">
          <div className="product-intro"><SectionHeading eyebrow="THE LADDER" title="Three levels of sophistication." /><p>The product range is structured around client need, analytical depth and regulatory responsibility. Current services are presented plainly; future tiers are signposted without being advertised as available.</p></div>
          <div className="product-grid product-grid--page">
            {productTiers.map((tier) => <article className={tier.statusTone === "future" ? "product-card product-card--future" : "product-card"} key={tier.number}><div className="product-topline"><span className="product-number">{tier.number} / TIER</span><span className="product-label">{tier.label}</span></div><span className={tier.statusTone === "future" ? "status-pill future" : "status-pill"}>{tier.status}</span><h3>{tier.title}</h3><p className="product-description">{tier.description}</p><div className="product-meta">Primary audience<strong>{tier.audience}</strong></div></article>)}
          </div>
          <div className="tier-note" style={{ marginTop: 22 }}><strong>Regulatory clarity</strong><span>Research and market-intelligence materials are not personal investment advice. Investment theses, portfolio strategy and capital management may constitute regulated activity depending on the content, client, jurisdiction and delivery model, and are not currently advertised as available.</span></div>
        </div>
      </section>

      <section className="section tinted">
        <div className="container">
          <SectionHeading eyebrow="AVAILABLE NOW" title="AI research and consultancy." description="We scope AI research and consultancy around the institution’s existing process, with the aim of reducing operating costs while maintaining analytical quality." />
          <div className="scope-grid">
            {currentServices.map((service) => <article className="scope-card" key={service.title}><div className="scope-card-top"><span className="status-pill">Current focus</span><ArrowUpRight size={20} /></div><h3>{service.title}</h3><p>{service.description}</p><ul>{service.points.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul><Link className="text-link" href="/contact">Discuss this service <ArrowUpRight size={16} /></Link></article>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="FUTURE CAPABILITIES" title="A roadmap, not a promise." description="The strategy roadmap gives the business room to grow without blurring what is live today. Each future tier would be introduced only after the appropriate review and infrastructure are in place." />
          <div className="scope-grid scope-grid--future">
            {futureServices.map((service) => <article className="scope-card scope-card--future" key={service.title}><div className="scope-card-top"><span className="status-pill future"><Clock3 size={13} /> Roadmap</span><span className="scope-index">Future tier</span></div><h3>{service.title}</h3><p>{service.description}</p><ul>{service.points.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul></article>)}
          </div>
        </div>
      </section>

      <section className="section tinted"><div className="container"><SectionHeading eyebrow="DEVELOPMENT PATH" title="Build credibility before complexity."/><div className="roadmap"><div className="roadmap-step"><span>STAGE 01</span><h3>Build the audience</h3><p>Identify institutional research workflows suitable for AI assistance.</p></div><div className="roadmap-step"><span>STAGE 02</span><h3>Monetise expertise</h3><p>Develop and evaluate bespoke systems against the existing process.</p></div><div className="roadmap-step"><span>STAGE 03</span><h3>Review strategy products</h3><p>Consider theses and portfolio work only after legal and regulatory review.</p></div><div className="roadmap-step"><span>STAGE 04</span><h3>Earn the right to scale</h3><p>Explore capital management when research, systems, regulation and track record support it.</p></div></div></div></section>
      <CTA title="Tell us what you need to understand." description="Start with the question, the market and the decision it supports. We will route the enquiry to the right part of the research architecture." />
    </>
  );
}


