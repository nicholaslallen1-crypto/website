import type { Metadata } from "next";
import { PageHero, Eyebrow } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Allen & Cooper about AI investment research, workflow automation and institutional consultancy." };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="CONTACT THE FIRM" title="Start with the workflow." description="Tell us which investment or research function is expensive, manual or difficult to scale, and what a useful output would look like." />
      <section className="section"><div className="container contact-layout"><div className="contact-side"><Eyebrow>INSTITUTIONAL ENQUIRIES</Eyebrow><h2>Thoughtful conversations start here.</h2><p>Allen & Cooper welcomes conversations with hedge funds, asset managers, insurers, pension funds, family offices and other organisations that manage capital.</p><div className="contact-note"><span>BUSINESS CONTACT</span><p>{site.email}</p><span>REGISTERED OFFICE</span><p>{site.registeredOffice}</p></div><p className="contact-caution">Please do not submit confidential trading information, personal financial data or instructions to transact. This form is not a channel for client orders, personal investment advice or regulated portfolio management.</p></div><div className="contact-panel"><h3>Discuss a solution</h3><p>Fields marked * are required.</p><ContactForm /></div></div></section>
    </>
  );
}


