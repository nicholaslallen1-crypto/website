import type { Metadata } from "next";
import { CTA, PageHero, SectionHeading } from "@/components/ui";

const stages = [
  { n: "01", title: "Map the function", desc: "Define the desk objective, current cost base, inputs, outputs, decision rights, dependencies and control environment." },
  { n: "02", title: "Choose the evidence", desc: "Separate public data, licensed data, internal documents and human judgement. Record provenance and access boundaries." },
  { n: "03", title: "Build the analyst layer", desc: "Design prompts, models, retrieval, tools and reporting around the workflow rather than forcing the workflow around a model." },
  { n: "04", title: "Validate the output", desc: "Test accuracy, consistency, latency, review burden, failure modes and total cost against the existing process." },
  { n: "05", title: "Operate with oversight", desc: "Keep human approval, permissions, audit trails, escalation rules and documented limitations in the live operating design." },
];

export const metadata: Metadata = { title: "Our Approach", description: "Allen & Cooper's evidence-led approach to institutional AI systems and investment workflow automation." };

export default function Methodology() {
  return (
    <>
      <PageHero eyebrow="OUR APPROACH" title="Automation with evidence, boundaries and accountability." description="Institutional AI should be useful enough to reduce cost and disciplined enough to be challenged. Our process keeps the economics, the evidence and the human decision rights visible." />
      <section className="section"><div className="container two-col"><SectionHeading eyebrow="THE DESIGN PRINCIPLE" title="Use AI where the work is repeatable. Keep responsibility where it belongs."/><div className="prose"><p>Allen & Cooper starts with a defined investment or research function, not a general claim that AI will transform everything. We look for work that is repetitive, data-rich, expensive to perform manually or difficult to scale consistently.</p><p>That may include research collection, document review, monitoring, scenario preparation, internal reporting or other workflows around an investment desk. We then design the system so that sources, assumptions, model output, human review and final decisions are distinguishable.</p><p>The target is better operating leverage. Similar output at lower cost is a hypothesis to test with the client&apos;s evidence, not a performance guarantee.</p></div></div></section>
      <section className="section tinted"><div className="container"><SectionHeading eyebrow="THE IMPLEMENTATION LOOP" title="A measured path from desk economics to operating system."/><div className="steps">{stages.map((stage) => <div className="step" key={stage.n}><span>{stage.n}</span><h3>{stage.title}</h3><p>{stage.desc}</p></div>)}</div></div></section>
      <section className="section"><div className="container methodology-callout"><div><span className="micro-label">A NOTE ON CLAIMS</span><h2>Proprietary systems. Measured claims.</h2></div><p>The firm may use internally developed models and analytical workflows. Claims about technology, performance, predictive accuracy or institutional adoption are only appropriate once internally verified and supported by suitable documentation.</p></div></section>
      <CTA title="Ask how we would scope the first workflow." description="We will explain the analytical frame, evidence requirements, control points and commercial questions before proposing a broader system." />
    </>
  );
}


