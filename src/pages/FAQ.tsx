import React from "react";
import ContentPage from "../components/ContentPage";
import { SITE_URL } from "../data/siteLinks";

const FAQS: { q: string; a: string }[] = [
  {
    q: "How do we start?",
    a: "Use AI Desk to draft a brief, or email a goal, audience, deadline, and budget band. A short written reply with next steps usually lands within one to two business days.",
  },
  {
    q: "Do you work fixed fee or hourly?",
    a: "Product and marketing sites are usually fixed fee against a written scope. Small fixes and ongoing support can be hourly via Upwork or a simple retainer.",
  },
  {
    q: "What stack do you prefer?",
    a: "TypeScript, React, Next.js or Vite, Tailwind, and pragmatic backends (Node, serverless, or headless CMS). WordPress when the content model truly needs it.",
  },
  {
    q: "Where is data from the contact form stored?",
    a: "Messages go through EmailJS when configured. Optional local save keeps a copy on your device until Supabase environment keys are set on the deployment.",
  },
  {
    q: "Can AI Desk replace a discovery call?",
    a: "It reduces back-and-forth by capturing goal, audience, and constraints up front. Complex products still need a short call before a binding estimate.",
  },
  {
    q: "Do you take equity-only projects?",
    a: "Rarely. Prefer cash for delivery phases; discuss hybrid only when the product already has clear traction and legal structure.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
  url: `${SITE_URL}/faq`,
};

const FAQ: React.FC = () => (
  <ContentPage
    title="FAQ"
    path="/faq"
    description="Straight answers about engagement, stack, data, and how AI Desk fits the process."
    keywords="FAQ web developer, hire React developer, project process"
    schemaMarkup={faqSchema}
  >
    <dl className="space-y-6">
      {FAQS.map((item) => (
        <div
          key={item.q}
          className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5"
        >
          <dt className="font-semibold text-slate-900 dark:text-white">{item.q}</dt>
          <dd className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{item.a}</dd>
        </div>
      ))}
    </dl>
  </ContentPage>
);

export default FAQ;
