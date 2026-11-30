import React from "react";
import ContentPage from "../components/ContentPage";

const Terms: React.FC = () => (
  <ContentPage
    title="Terms of use"
    path="/terms"
    description="Terms for using this portfolio site and its free tools. Last updated 30 November 2026."
    keywords="terms of use, portfolio website terms"
  >
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Site purpose</h2>
    <p>
      This website presents work, writing, and free tools from Sourav Sarker Suvra. Content is informational
      and may change without notice. Project quotes require a separate written agreement.
    </p>
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Free tools</h2>
    <p>
      AI Desk and template studio features are provided “as is.” Outputs are starting points, not legal,
      medical, or financial advice. On-device models run in your browser at your own resource cost.
    </p>
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Intellectual property</h2>
    <p>
      Site design, writing, and original code samples remain owned by Sourav unless a paid license or
      assignment is agreed in writing. Free template snippets may be adapted in client projects with attribution appreciated but not required for commercial use of short samples.
    </p>
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Acceptable use</h2>
    <p>
      Do not abuse forms, attempt to disrupt the service, scrape personal data, or misrepresent affiliation.
      Automated bulk submissions may be blocked.
    </p>
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Limitation</h2>
    <p>
      To the fullest extent allowed by law, liability for use of this free site and tools is limited to the
      amount you paid for the specific paid engagement, if any. Paid work is governed by its own contract.
    </p>
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Contact</h2>
    <p>
      Questions about these terms: suravsuvra007@gmail.com
    </p>
  </ContentPage>
);

export default Terms;
