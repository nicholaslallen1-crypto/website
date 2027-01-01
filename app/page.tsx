import Link from "next/link";
import { ChartNoAxesCombined, Compass, Globe2, Layers3, ScanSearch } from "lucide-react";
import { CTA, Eyebrow, SectionHeading } from "@/components/ui";
import { productTiers } from "@/lib/site";

const clientTypes = [
  { label: "Hedge funds", title: "Support the desk", text: "Automate repeatable research and monitoring around the investment process already in place." },
  { label: "Asset managers", title: "Scale coverage", text: "Give lean teams broader analytical coverage without adding the same cost base linearly." },
  { label: "Insurers", title: "Strengthen oversight", text: "Create consistent research trails, scenario views and committee-ready reporting." },
  { label: "Pension funds", title: "Modernise the function", text: "Make institutional research more efficient while preserving governance and accountability." },
  { label: "Other capital managers", title: "Build leverage", text: "Design a practical AI layer around the workflows that matter most to your organisation." },
];

const disciplines = [
  { icon: ChartNoAxesCombined, no: "01", title: "AI desk design", text: "Map a defined investment function and identify where automation can lower operating cost without obscuring responsibility." },
  { icon: ScanSearch, no: "02", title: "Research automation", text: "Turn data, documents and internal knowledge into repeatable analytical workflows for teams that manage capital." },
  { icon: Globe2, no: "03", title: "Decision context", text: "Connect macro, fundamental, quantitative and cross-asset inputs to the decisions a desk actually makes." },
  { icon: Compass, no: "04", title: "Evidence and oversight", text: "Keep assumptions, sources, validation and human review visible so the system can be challenged and improved." },
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-orbit" aria-hidden="true" />
        <div className="container hero-content">
          <div className="hero-left">
            <Eyebrow light>AI SOLUTIONS FOR CAPITAL MANAGERS</Eyebrow>
            <h1>Institutional intelligence. <em>Lower operating cost.</em></h1>
            <p>Allen & Cooper builds AI-powered research and workflow systems for hedge funds, asset managers, insurers, pension funds and other institutions that manage capital.</p>
            <div className="hero-actions">
              <Link href="/offerings" className="btn btn-ivory">Explore solutions</Link>
              <Link href="/contact" className="subtle-link light-link">Discuss your workflow</Link>
            </div>
            <div className="hero-metrics" aria-label="Firm positioning">
              <div className="hero-metric"><strong>01</strong><span>Lower cost to serve</span></div>
              <div className="hero-metric"><strong>02</strong><span>Human oversight</span></div>
              <div className="hero-metric"><strong>03</strong><span>Built for institutions</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract AI investment desk framework">
            <div className="data-chart">
              <div className="chart-head"><span>ALLEN & COOPER / AI DESK</span><span>INSTITUTIONAL · AUDITABLE</span></div>
              <svg viewBox="0 0 470 300" role="img" aria-label="Decorative analytical system lines" preserveAspectRatio="none">
                <defs><linearGradient id="fade" x1="0" x2="1"><stop offset="0" stopColor="#bba17c" stopOpacity="0.08" /><stop offset="1" stopColor="#e4c77d" stopOpacity="0.95" /></linearGradient></defs>
                {[55, 110, 165, 220, 275].map((y) => <line key={y} x1="0" y1={y} x2="470" y2={y} stroke="#34485c" strokeWidth="1" />)}
                {[70, 140, 210, 280, 350, 420].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="300" stroke="#34485c" strokeWidth="1" />)}
                <polyline points="0,228 35,201 65,210 95,177 130,190 155,142 180,154 205,111 239,128 267,88 289,115 321,70 349,80 375,46 400,67 431,35 470,17" fill="none" stroke="url(#fade)" strokeWidth="2.3" />
                <polyline points="0,250 30,240 70,243 112,217 149,226 181,205 214,220 240,185 275,193 315,172 353,180 391,148 420,158 470,133" fill="none" stroke="#66849b" strokeWidth="1.5" strokeOpacity=".8" />
              </svg>
              <div className="chart-foot"><span>DATA × MODELS × OVERSIGHT</span><span>SYSTEM / 01</span></div>
              <div className="chart-callout">From data to decision support.</div>
            </div>
          </div>
        </div>
        <div className="container hero-bottom"><span>BUILT FOR CAPITAL MANAGERS</span><div>Hedge funds <i /> Asset managers <i /> Insurers <i /> Pension funds</div></div>
      </section>

      <section className="signal-strip"><div className="container signal-strip-inner"><strong>One firm. A <em>lower-cost investment desk architecture.</em></strong><span>Research → automation → future allocation support</span></div></section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div><Eyebrow>THE THESIS</Eyebrow><h2>Capital managers already have <em>news.</em></h2></div>
          <div><p className="large-copy">They need more leverage from the work behind the decision.</p><p>Allen & Cooper helps institutions modernise research collection, synthesis, monitoring, reporting and investment-committee preparation. The aim is practical: perform a defined desk function with an AI-enabled system that is more economical to run, transparent enough to challenge and designed around human accountability.</p><Link href="/about" className="text-link">Why Allen & Cooper</Link></div>
        </div>
      </section>

      <section className="section tinted">
        <div className="container">
          <SectionHeading eyebrow="THE SOLUTION ARCHITECTURE" title="Start with a workflow. Scale into a desk." description="Every engagement begins with a specific operating problem. The architecture can grow from one research workflow into a broader institutional intelligence layer, without advertising future regulated services as if they were live today." />
          <div className="product-grid">
            {productTiers.map((tier) => (
              <Link href="/offerings" className={tier.statusTone === "future" ? "product-card product-card--future" : "product-card"} key={tier.number}>
                <div className="product-topline"><span className="product-number">{tier.number} / TIER</span><span className="product-label">{tier.label}</span></div>
                <span className={tier.statusTone === "future" ? "status-pill future" : "status-pill"}>{tier.status}</span>
                <h3>{tier.title}</h3><p className="product-description">{tier.description}</p>
                <div className="product-meta">Designed for<strong>{tier.audience}</strong></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section research-section">
        <div className="container"><SectionHeading eyebrow="WHO WE SERVE" title="Built for institutions that manage capital." description="The best fit is a team with a real investment process, meaningful research overhead and a reason to improve its return on operating cost." />
          <div className="pillars">{clientTypes.map((client) => <Link href="/contact" className="pillar" key={client.label}><span className="pillar-number">CLIENT TYPE</span><h3>{client.title}</h3><p><strong>{client.label}</strong><br />{client.text}</p></Link>)}</div>
        </div>
      </section>

      <section className="section approach-section">
        <div className="container approach-grid">
          <div><Eyebrow>THE OPERATING PRINCIPLE</Eyebrow><h2>Take work out of the desk. Keep judgement in the room.</h2><p>AI should reduce repetitive cost and increase analytical capacity, not turn an opaque model into an unaccountable decision-maker. Our approach keeps the system useful, reviewable and tied to a defined institutional workflow.</p><Link href="/methodology" className="btn btn-navy">See our approach</Link></div>
          <div className="approach-items">{disciplines.map(({ icon: Icon, no, title, text }) => <div key={no}><Icon /><span>{no}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </section>

      <section className="section feature-band"><div className="container feature-grid"><div><Layers3 size={27} /><h3>Lower cost per workflow.</h3><p>Replace expensive, manual processes with a system scoped to the work that needs to be done.</p></div><div><ChartNoAxesCombined size={27} /><h3>Consistent research memory.</h3><p>Preserve sources, assumptions, outputs and feedback so work compounds instead of disappearing into inboxes.</p></div><div><ScanSearch size={27} /><h3>Ready for controls.</h3><p>Make validation, human review, permissions and limitations part of the operating design from the start.</p></div></div></section>
      <CTA title="See what a lower-cost desk function could look like." description="Bring us the workflow, the current cost base and the output your team needs. We will help define the right first system." />
    </>
  );
}

