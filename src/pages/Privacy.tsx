import React from "react";
import ContentPage from "../components/ContentPage";

const Privacy: React.FC = () => (
  <ContentPage
    title="Privacy policy"
    path="/privacy"
    description="How this site handles information. Last updated 30 November 2026."
    keywords="privacy policy, data handling, portfolio site"
  >
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">What we collect</h2>
    <p>
      Contact form fields you submit (name, email, message). Optional AI Desk drafts saved in your browser
      via localStorage. Analytics may record anonymized traffic depending on the host configuration.
    </p>
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">How it is used</h2>
    <p>
      Form submissions are used only to respond to project inquiries. On-device AI Desk tools do not send
      your draft text to Sourav’s servers. Third-party email delivery (EmailJS) processes messages when enabled.
    </p>
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Storage and retention</h2>
    <p>
      Browser-local data stays on your device until you clear site data. Email copies are retained as needed
      to manage conversations. Supabase, when configured, stores inquiries under the project’s access rules.
    </p>
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Your choices</h2>
    <p>
      Request deletion of inquiry emails by writing to suravsuvra007@gmail.com. Clear localStorage in your
      browser to remove AI Desk drafts. Do not submit sensitive government IDs or payment card numbers via the form.
    </p>
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Third parties</h2>
    <p>
      Hosting may use Vercel. Profile links point to GitHub, LinkedIn, X, ORCID, and Upwork—each governed by
      their own policies when you leave this site.
    </p>
  </ContentPage>
);

export default Privacy;
