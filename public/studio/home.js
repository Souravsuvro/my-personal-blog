import { j as jsx } from '/assets/vendor-react-CEOHJdc2.js';

const homepage = `
  <section class="ss-hero ss-shell" id="hero" aria-labelledby="ss-heading">
    <div class="ss-hero-copy">
      <div class="ss-eyebrow"><i></i> INDEPENDENT PRODUCT STUDIO</div>
      <h1 id="ss-heading">Make the web<br>work <em>better.</em></h1>
      <p>I’m Sourav Suvra, a full-stack product engineer. I design and build websites, web apps, and AI tools that tackle real business problems.</p>
      <div class="ss-actions">
        <a class="ss-button ss-primary" href="/fit">Start a project <span aria-hidden="true">↗</span></a>
        <a class="ss-button ss-secondary" href="#latest-works">Explore my work <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <div class="ss-visual">
      <div class="ss-visual-top"><span><i></i> SELECTED BUILD</span><span>01 / 03</span></div>
      <img src="/images/latestwork/finance-app-dashboard.png" alt="Personal finance dashboard with spending charts and account summaries" width="800" height="600" fetchpriority="high">
      <div class="ss-visual-bottom"><div><small>PRODUCT DESIGN / DEVELOPMENT</small><strong>Personal Finance Dashboard</strong></div><a href="/work/finance-app-dashboard" aria-label="View the personal finance dashboard case study">↗</a></div>
    </div>
  </section>
  <div class="ss-strip"><div class="ss-shell ss-strip-inner"><span>BUILT FOR REAL BUSINESSES</span><span><b>01</b> Conversion-focused websites</span><span><b>02</b> Custom web apps</span><span><b>03</b> Practical AI tools</span></div></div>
  <section class="ss-shell ss-section" id="latest-works" aria-labelledby="ss-work">
    <div class="ss-section-head"><div><div class="ss-eyebrow"><i></i> FIELD NOTES / 01</div><h2 id="ss-work">Selected work.</h2></div><p>A closer look at the decisions behind the interface, from product direction to implementation.</p></div>
    <div class="ss-work-grid" id="case-studies">
      <a class="ss-work-card" href="/work/marketflick-ai"><img src="/images/latestwork/marketflickai-landing-page-design.png" alt="MarketFlick AI landing page" width="800" height="600" loading="lazy"><div><div><small>01 / AI PRODUCT</small><h3>MarketFlick AI</h3></div><span aria-hidden="true">↗</span></div></a>
      <a class="ss-work-card" href="/work/ecommerce-platform"><img src="/images/latestwork/ecommerce-design.png" alt="E-commerce storefront design" width="800" height="600" loading="lazy"><div><div><small>02 / E-COMMERCE</small><h3>E-commerce Platform</h3></div><span aria-hidden="true">↗</span></div></a>
      <a class="ss-work-card" href="/work/money-transfer-platform"><img src="/images/latestwork/money-ransfer-web-design.png" alt="Money transfer web interface" width="800" height="600" loading="lazy"><div><div><small>03 / FINTECH</small><h3>Money Transfer Platform</h3></div><span aria-hidden="true">↗</span></div></a>
    </div>
  </section>
  <section class="ss-about ss-shell" id="about" aria-labelledby="ss-about-heading">
    <div class="ss-portrait"><img src="/images/sourav.png" alt="Sourav Suvra" width="512" height="465" loading="lazy"></div>
    <div class="ss-about-copy"><div class="ss-eyebrow"><i></i> THE PERSON BEHIND THE WORK</div><h2 id="ss-about-heading">Design and engineering, in one place.</h2><p>I take projects from early scoping and interface design through development and launch. I work with React and TypeScript, and add AI when it makes a workflow easier.</p><a href="/services" class="ss-text-link">See how I work <span aria-hidden="true">↗</span></a></div>
  </section>
  <section class="ss-shell ss-section ss-contact" id="contact" aria-labelledby="ss-contact-heading">
    <div><div class="ss-eyebrow"><i></i> HAVE SOMETHING IN MIND?</div><h2 id="ss-contact-heading">Let’s talk about it.</h2><p>Share your goals, timeline, and budget through the project fit check.</p></div>
    <div class="ss-actions"><a class="ss-button ss-primary" href="/fit">Check project fit ↗</a><a class="ss-button ss-secondary" href="/tools">Try AI Desk ↗</a></div>
  </section>
  <div class="ss-shell ss-utility"><a href="/pricing">Pricing</a><a href="/blog">Journal</a><a href="/resources">Resources</a><a href="/dashboard">Studio dashboard <span aria-hidden="true">↗</span></a></div>
`;

export default function Homepage() {
  return jsx.jsx('div', { className: 'ss-home', dangerouslySetInnerHTML: { __html: homepage } });
}
