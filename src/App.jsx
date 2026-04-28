import React from 'react';

const coreFeatures = [
  {
    title: 'Campaign Management',
    text: 'Launch, monitor, and optimize campaigns from a single dashboard with live data updates and clear budget controls.',
  },
  {
    title: 'Ad Group Automation',
    text: 'Automate targeting, pacing, schedules, and bidding across location, demographics, device type, and interests.',
  },
  {
    title: 'Creative Management',
    text: 'Organize video creatives, thumbnails, and ad copy in one library with precise TikTok previews before publishing.',
  },
  {
    title: 'Audience Management',
    text: 'Build custom, lookalike, and retargeting audiences with customer imports and behavior-based segmentation.',
  },
  {
    title: 'Reporting & Analytics',
    text: 'Track impressions, clicks, conversions, CPM, CPC, CTR, and ROAS with exportable reporting views.',
  },
  {
    title: 'Automated Rules & Alerts',
    text: 'Pause, resume, or adjust campaigns automatically when performance crosses the thresholds you define.',
  },
];

const audiences = [
  'Direct Advertisers',
  'Marketing Agencies',
  'E-commerce Brands',
  'Developers & Integrators',
];

const benefits = [
  'Built on TikTok\'s official Marketing API',
  'Secure OAuth 2.0 authentication and data encryption',
  'Real-time data sync with TikTok Ads Manager',
  'Designed for performance, reliability, and scale',
  'Supports sandbox and production environments',
];

const steps = [
  'Connect your TikTok Ads account securely via OAuth',
  'Create campaigns, ad groups, and ads through the interface',
  'Target your audience with advanced filters',
  'Launch campaigns and monitor performance in real time',
  'Optimize based on insights to improve ROI',
];

const pricing = [
  { name: 'Starter', price: 'Free', detail: '1 account, basic reporting, up to 5 campaigns' },
  { name: 'Professional', price: '$19/mo', detail: '5 accounts, full analytics, automation rules' },
  { name: 'Agency', price: '$49/mo', detail: 'Unlimited accounts, team access, priority support' },
  { name: 'Enterprise', price: 'Custom', detail: 'Dedicated support, custom integrations, SLA' },
];

const metrics = [
  { label: 'Accounts managed', value: '50+' },
  { label: 'Automation rules', value: '100%' },
  { label: 'Reporting visibility', value: 'Live' },
  { label: 'Security model', value: 'TLS 1.2+' },
];

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">A</span>
          <div>
            <p>AdsFlow</p>
            <span>TikTok Ads Management Platform</span>
          </div>
        </div>
        <nav className="topnav" aria-label="Primary">
          <a href="#features">Features</a>
          <a href="#workflow">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Official TikTok Marketing API workflows</p>
            <h1>Run TikTok ads with less manual work and more control.</h1>
            <p className="hero-text">
              AdsFlow brings campaign creation, automation, analytics, and multi-account management into one focused product experience for teams that want speed without losing precision.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#pricing">View pricing</a>
              <a className="button button-secondary" href="#security">Security details</a>
            </div>

            <div className="metric-row">
              {metrics.map((metric) => (
                <article key={metric.label} className="metric-card">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-card panel-highlight">
              <span className="panel-label">Campaign Snapshot</span>
              <h2>Always-on control center</h2>
              <p>Track budgets, optimize bidding, and watch performance updates as they happen.</p>
              <ul>
                <li>Live reporting dashboard</li>
                <li>Budget and bid management</li>
                <li>Rule-based automation</li>
              </ul>
            </div>
            <div className="panel-grid">
              <article className="panel-card stat-card">
                <span>ROAS</span>
                <strong>4.8x</strong>
                <p>Optimization-ready view</p>
              </article>
              <article className="panel-card stat-card">
                <span>CTR</span>
                <strong>3.4%</strong>
                <p>Creative performance signal</p>
              </article>
              <article className="panel-card stat-card">
                <span>Alerts</span>
                <strong>12</strong>
                <p>Triggered automation rules</p>
              </article>
              <article className="panel-card stat-card">
                <span>Accounts</span>
                <strong>8</strong>
                <p>Managed from one login</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="features">
          <div className="section-heading">
            <p className="eyebrow">Core features</p>
            <h2>Everything the document calls for, structured for a real product site.</h2>
          </div>
          <div className="feature-grid">
            {coreFeatures.map((feature) => (
              <article key={feature.title} className="feature-card">
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section split-section">
          <div>
            <p className="eyebrow">Who it is for</p>
            <h2>Built for advertisers, agencies, brands, and technical teams.</h2>
            <div className="tag-list">
              {audiences.map((audience) => (
                <span key={audience} className="tag">{audience}</span>
              ))}
            </div>
          </div>
          <div className="benefit-card">
            <p className="eyebrow">Why AdsFlow</p>
            <ul>
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="workflow">
          <div className="section-heading">
            <p className="eyebrow">How it works</p>
            <h2>A simple operating model for campaign teams.</h2>
          </div>
          <div className="workflow">
            {steps.map((step, index) => (
              <article key={step} className="workflow-step">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="pricing">
          <div className="section-heading">
            <p className="eyebrow">Pricing</p>
            <h2>Plans mapped directly from the document.</h2>
          </div>
          <div className="pricing-grid">
            {pricing.map((plan) => (
              <article key={plan.name} className="pricing-card">
                <h3>{plan.name}</h3>
                <strong>{plan.price}</strong>
                <p>{plan.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section security-section" id="security">
          <div className="section-heading">
            <p className="eyebrow">Security & compliance</p>
            <h2>Privacy, API usage, and account controls are treated as product features.</h2>
          </div>
          <div className="security-grid">
            <article className="security-card">
              <h3>Security</h3>
              <p>All traffic uses TLS 1.2+ and user credentials are handled through TikTok's OAuth flow.</p>
            </article>
            <article className="security-card">
              <h3>Privacy policy</h3>
              <p>Only the data required to run the platform is collected, stored securely, and used to deliver advertising management services.</p>
            </article>
            <article className="security-card">
              <h3>Terms of service</h3>
              <p>Usage is governed by TikTok advertising policies, API terms, account responsibility, and platform rules.</p>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Ready for support, partnership, or API integration conversations.</h2>
          </div>
          <div className="contact-card">
            <a href="mailto:adsflow@neaksina.site">adsflow@neaksina.site</a>
            <a href="https://neaksina.site" target="_blank" rel="noreferrer">neaksina.site</a>
            <p>Monday to Friday, 9:00 AM to 6:00 PM GMT+7</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;