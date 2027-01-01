import type { Metadata } from "next";
import { CTA, PageHero, SectionHeading } from "@/components/ui";

const capabilities = [
  { no: "01", title: "Document intelligence", tag: "REPORTS · FILINGS · INTERNAL KNOWLEDGE", desc: "Extract, compare and synthesise the documents a desk already depends on, with sources and review trails kept visible.", focus: ["Long-form report and filing review", "Cross-document comparison", "Source-linked research summaries", "Searchable institutional memory"] },
  { no: "02", title: "Macro and cross-asset synthesis", tag: "REGIMES · POLICY · TRANSMISSION", desc: "Connect economic data, policy developments and market behaviour into structured context for the decisions a team is considering.", focus: ["Growth, inflation and liquidity regimes", "Policy transmission and scenario context", "Cross-asset relationships", "Uncertainty and competing hypotheses"] },
  { no: "03", title: "Fundamental and quantitative research", tag: "COMPANIES · DATA · MODELS", desc: "Support repeatable coverage across companies, sectors and datasets without requiring every analytical task to be rebuilt manually.", focus: ["Financial and operating-driver analysis", "Valuation and sensitivity frameworks", "Data preparation and quality checks", "Model outputs with human interpretation"] },
  { no: "04", title: "Monitoring and decision packs", tag: "ALERTS · COMMITTEES · OVERSIGHT", desc: "Turn changes in data, documents and assumptions into concise monitoring and reporting workflows for investment teams and committees.", focus: ["Defined trigger and escalation rules", "Scenario and risk monitoring", "Investment-committee preparation", "Versioned outputs and approvals"] },
  { no: "05", title: "Research memory and feedback", tag: "PROVENANCE · VALIDATION · LEARNING", desc: "Preserve prior research, outcomes, assumptions and feedback so the system becomes more useful over time without pretending that every hypothesis is proven.", focus: ["Chronological research records", "Evidence and provenance", "Forecast and output evaluation", "Known limitations and open questions"] },
];

export const metadata: Metadata = { title: "AI Research", description: "The AI research capabilities behind Allen & Cooper's institutional investment desk solutions." };

export default function Research() {
  return (
    <>
      <PageHero eyebrow="AI RESEARCH CAPABILITIES" title="The research layer behind the desk." description="Allen & Cooper builds AI-enabled analytical workflows for institutions that already have market access and internal news. The value is in making research more structured, repeatable and economical to operate." />
      <section className="section"><div className="container"><div className="scope-banner"><div><strong>Not another news feed. A research function.</strong><p>Use AI to collect, structure, test and report the information your team already receives, with clear boundaries around source quality, human review and intended use.</p></div><span>Current focus</span></div><SectionHeading eyebrow="SYSTEM CAPABILITIES" title="Designed around the work institutions actually do."/><div className="coverage-list">{capabilities.map((item) => <article className="coverage-item" key={item.no}><div className="coverage-left"><span className="small-num">{item.no} / {item.tag}</span><h3>{item.title}</h3><p>{item.desc}</p></div><div className="coverage-right"><span className="micro-label">EXAMPLE WORKFLOWS</span>{item.focus.map((focus) => <div key={focus}>{focus}</div>)}</div></article>)}</div></div></section>
      <section className="section tinted"><div className="container two-col"><SectionHeading eyebrow="HOW THE LAYER FITS" title="Model-agnostic. Workflow-specific."/><div className="prose"><p>The system is designed around the client&apos;s existing process, data permissions and control environment. It can support a defined desk function rather than asking the organisation to adopt a generic public research product.</p><p>We separate source material, analytical transformation, model judgement, human review and final output. That makes it easier to identify where a result came from, where uncertainty remains and where a person must decide.</p><p>Any research output is decision support, not a guarantee of performance. The work is scoped to the agreed use case and reviewed against the client&apos;s legal, compliance and governance requirements.</p></div></div></section>
      <CTA title="Discuss the research function you want to modernise." description="Bring the desk, process or reporting burden that is absorbing too much time. We will help identify a contained first workflow." />
    </>
  );
}

