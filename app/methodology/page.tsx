import type { Metadata } from "next";
import { CTA, Eyebrow, PageHero, SectionHeading } from "@/components/ui";

const steps = [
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
      <section className="section tinted"><div className="container"><SectionHeading eyebrow="THE IMPLEMENTATION LOOP" title="A measured path from desk economics to operating system." description="The five stages keep an engagement practical, testable and proportionate to the risk of the workflow being changed."/><div className="steps">{steps.map((step) => <article className="step" key={step.n}><span>{step.n}</span><h3>{step.title}</h3><p>{step.desc}</p></article>)}</div></div></section>
      <section className="section"><div className="container methodology-callout"><div><Eyebrow>A NOTE ON CLAIMS</Eyebrow><h2>Proprietary systems. Measured claims.</h2></div><p>Allen & Cooper may develop internal tools, research memory and analytical systems. Claims about accuracy, savings, predictive performance or desk replacement should be made only when supported by suitable documentation, a defined comparator and appropriate client and regulatory review.</p></div></section>
      <section className="section tinted"><div className="container two-col"><div><Eyebrow>WHAT GOOD LOOKS LIKE</Eyebrow><h2>More capacity. Less hidden work.</h2></div><div className="prose"><p>A successful deployment should make the team faster or more consistent without creating a new black box that nobody can maintain. It should reduce avoidable manual effort, preserve institutional knowledge and make it easier to see when the system is uncertain or wrong.</p><p>That is the standard we use before expanding from one contained workflow to a wider investment-desk architecture.</p></div></div></section>
      <CTA title="Ask how we would scope the first workflow." description="We will explain the analytical frame, evidence requirements, control points and commercial questions before proposing a broader system." />
    </>
  );
}

