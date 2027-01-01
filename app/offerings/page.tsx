import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock3 } from "lucide-react";
import { CTA, PageHero, SectionHeading } from "@/components/ui";
import { productTiers } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Solutions",
  description: "AI-powered investment research, workflow automation and consultancy for institutional capital managers.",
};

const currentServices = [
  { title: "AI investment research desk", description: "A defined, AI-enabled research function for teams that need more analytical capacity without recreating the cost of a larger desk.", points: ["Macro, fundamental, quantitative and cross-asset research workflows", "Source-aware outputs with documented assumptions and limitations", "Human review points, escalation paths and repeatable reporting"] },
  { title: "Investment workflow automation", description: "Practical automation for the work around the decision: collecting inputs, synthesising documents, monitoring changes and preparing internal materials.", points: ["Research collection and document intelligence", "Scenario packs, monitoring alerts and committee preparation", "Integrations and operating procedures shaped around existing systems"] },
  { title: "Institutional AI consultancy", description: "A focused advisory and implementation engagement for organisations that want to modernise legacy research processes with an economically grounded roadmap.", points: ["Desk economics and workflow mapping", "System design, vendor and model evaluation", "Governance, training and a measured path to adoption"] },
];

const futureServices = [
  { title: "Investment theses", description: "Future strategy research and thesis-generation capabilities, introduced only when evidence, governance and the applicable regulatory perimeter support them.", points: ["Scenario and invalidation frameworks", "Structured thesis monitoring", "Documented approval and review process"] },
  { title: "Portfolio strategy", description: "A potential future decision-support layer for allocation, risk and portfolio construction. This is not currently advertised as a live regulated service.", points: ["Allocation and diversification frameworks", "Risk, drawdown and exposure analysis", "Human approval before any client action"] },
  { title: "Capital management", description: "A long-term possibility, not a current public offering. Any discretionary management or fund vehicle would require full legal, compliance and regulatory preparation.", points: ["Formal permissions and investor documentation", "Custody, administration and operational controls", "Independent oversight and reporting"] },
];

export default function Offerings() {
  return (
    <>
      <PageHero eyebrow="AI SOLUTIONS & CONSULTANCY" title="Modernise the work behind capital allocation." description="Allen & Cooper helps capital managers replace expensive, manual research processes with AI-enabled systems that are scoped to a defined desk function, transparent enough to review and designed to cost less to operate." />
      <section className="section">
        <div className="container">
          <div className="product-intro"><SectionHeading eyebrow="THE ARCHITECTURE" title="Three layers. One operating thesis." /><p>Start where the operating cost is visible. Add intelligence, automation and governance in stages. The goal is not to publish another news feed; it is to make an institutional research function more efficient and more consistent.</p></div>
          <div className="product-grid product-grid--page">
            {productTiers.map((tier) => <article className={tier.statusTone === "future" ? "product-card product-card--future" : "product-card"} key={tier.number}><div className="product-topline"><span className="product-number">{tier.number} / TIER</span><span className="product-label">{tier.label}</span></div><span className={tier.statusTone === "future" ? "status-pill future" : "status-pill"}>{tier.status}</span><h3>{tier.title}</h3><p className="product-description">{tier.description}</p><div className="product-meta">Primary audience<strong>{tier.audience}</strong></div></article>)}
          </div>
          <div className="tier-note" style={{ marginTop: 22 }}><strong>Regulatory clarity</strong><span>Current services are AI research, workflow automation and consultancy. They do not constitute a public offer of personal investment advice, discretionary portfolio management, execution or client-money services. Future strategy and capital-management tiers are shown for architecture only and are not currently advertised as available.</span></div>
        </div>
      </section>

      <section className="section tinted">
        <div className="container">
          <SectionHeading eyebrow="AVAILABLE NOW" title="AI with a defined job to do." description="Commercial terms are scoped to the workflow, control environment and output required. We start with the operating problem, not a generic software licence." />
          <div className="scope-grid">
            {currentServices.map((service) => <article className="scope-card" key={service.title}><div className="scope-card-top"><span className="status-pill">Available now</span></div><h3>{service.title}</h3><p>{service.description}</p><ul>{service.points.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul><Link className="text-link" href="/contact">Discuss this solution</Link></article>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="FUTURE CAPABILITIES" title="A roadmap, not a promise." description="The platform can support deeper capital-allocation workflows over time. Each future tier would be introduced only after the appropriate evidence, governance, permissions and operating infrastructure are in place." />
          <div className="scope-grid scope-grid--future">
            {futureServices.map((service) => <article className="scope-card scope-card--future" key={service.title}><div className="scope-card-top"><span className="status-pill future"><Clock3 size={13} /> Roadmap</span><span className="scope-index">Future tier</span></div><h3>{service.title}</h3><p>{service.description}</p><ul>{service.points.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul></article>)}
          </div>
        </div>
      </section>

      <section className="section tinted"><div className="container"><SectionHeading eyebrow="IMPLEMENTATION PATH" title="Earn the right to scale."/><div className="roadmap"><div className="roadmap-step"><span>STAGE 01</span><h3>Map the desk</h3><p>Define the function, cost base, inputs, outputs, decision rights and control points.</p></div><div className="roadmap-step"><span>STAGE 02</span><h3>Build the first workflow</h3><p>Deploy a contained research or automation use case with clear acceptance criteria.</p></div><div className="roadmap-step"><span>STAGE 03</span><h3>Validate the economics</h3><p>Compare output quality, review burden, resilience and total cost against the current process.</p></div><div className="roadmap-step"><span>STAGE 04</span><h3>Expand with governance</h3><p>Scale only when the system, evidence and regulatory perimeter support the next level of responsibility.</p></div></div></div></section>
      <CTA title="Tell us which desk process is ready to change." description="Share the function, the current friction and the output your team needs. We will help scope a practical first engagement." />
    </>
  );
}

