import React from 'react';
import PromptConsole from './components/PromptConsole';
import ProductTabs from './components/ProductTabs';
import QuantoraLogo from './components/QuantoraLogo';
import SectionTitle from './components/SectionTitle';
import UseCaseShowcase from './components/UseCaseShowcase';
import {
  briefCycles,
  faqs,
  impactHighlights,
  metrics,
  navigationLinks,
  pricingTiers,
  productTabs,
  studioHighlights,
  testimonials,
  trustLogos,
  useCases,
  workflowSteps,
} from './data/quantoraContent';
import './styles.css';

function MetricCard({ value, label }) {
  return (
    <div className="metric-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function WorkflowCard({ step, title, copy }) {
  return (
    <article className="workflow-card reveal-up">
      <span className="workflow-step">{step}</span>
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  );
}

function ImpactCard({ value, title, copy }) {
  return (
    <article className="impact-card reveal-up">
      <span className="impact-value">{value}</span>
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  );
}

function StudioCard({ title, copy }) {
  return (
    <article className="studio-card reveal-up">
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  );
}

function PricingCard({ name, price, description, featured, cta, features }) {
  return (
    <article className={`pricing-card reveal-up ${featured ? 'featured' : ''}`}>
      <div className="pricing-header">
        <div>
          <span className="pricing-name">{name}</span>
          <h3>{price}</h3>
        </div>
        {featured ? <span className="pricing-badge">Most Popular</span> : null}
      </div>
      <p className="pricing-copy">{description}</p>
      <a className={`button ${featured ? 'primary' : 'ghost'} block`} href="#contact">
        {cta}
      </a>
      <ul className="list-stack">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </article>
  );
}

function TestimonialCard({ quote, name, role }) {
  return (
    <article className="testimonial-card reveal-up">
      <p>{quote}</p>
      <div className="testimonial-meta">
        <strong>{name}</strong>
        <span>{role}</span>
      </div>
    </article>
  );
}

function App() {
  return (
    <div className="page-shell">
      <div className="page-noise" />
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />

      <header className="topbar">
        <a className="brand-lockup" href="#home" aria-label="Quantora AI home">
          <QuantoraLogo />
        </a>

        <nav className="topnav" aria-label="Primary navigation">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="button ghost small-hide" href="#contact">
          Book Demo
        </a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy reveal-up">
            <span className="eyebrow">Generative Creative Operating System</span>
            <h1>Quantora AI builds photo, video, and campaign assets with studio polish.</h1>
            <p className="hero-text">
              Create cinematic AI videos, premium product photography, avatar explainers, and
              fully branded launch campaigns from one beautifully orchestrated React experience.
            </p>

            <div className="tag-row hero-tags">
              <span className="soft-tag">AI Photo Generator</span>
              <span className="soft-tag">AI Video Generator</span>
              <span className="soft-tag">Brand-safe workflows</span>
            </div>

            <div className="hero-actions">
              <a className="button primary" href="#generators">
                Explore Generators
              </a>
              <a className="button ghost" href="#workflow">
                See Workflow
              </a>
            </div>

            <div className="hero-metrics">
              {metrics.map((metric) => (
                <MetricCard key={metric.label} {...metric} />
              ))}
            </div>
          </div>

          <div className="hero-preview reveal-up delay-1">
            <div className="dashboard-shell">
              <div className="dashboard-header">
                <div>
                  <span className="eyebrow soft">Live Render Board</span>
                  <h2>Creative Command Center</h2>
                </div>
                <span className="status-pill">92 Active Jobs</span>
              </div>

              <div className="dashboard-grid">
                <article className="dashboard-card accent lift-card">
                  <span>Prompt Direction</span>
                  <strong>Luxury skincare launch with cinematic droplets and satin lighting.</strong>
                  <div className="signal-group">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </article>

                <article className="dashboard-card">
                  <span>Delivery Channels</span>
                  <ul className="list-stack compact">
                    <li>Vertical short-form video cuts</li>
                    <li>Studio-grade product image pack</li>
                    <li>Retail display mockups and ad copy</li>
                  </ul>
                </article>

                <article className="dashboard-card wide">
                  <span>Pipeline Timeline</span>
                  <div className="timeline-list">
                    <div><strong>Scene Planning</strong><em>00:12</em></div>
                    <div><strong>Photo Generation</strong><em>00:26</em></div>
                    <div><strong>Video Styling</strong><em>00:41</em></div>
                    <div><strong>Brand QA Export</strong><em>00:57</em></div>
                  </div>
                </article>
              </div>

              <div className="dashboard-footer">
                <div className="footer-card"><span>Consistency Score</span><strong>98.4%</strong></div>
                <div className="footer-card"><span>Versioned Assets</span><strong>1,284</strong></div>
                <div className="footer-card"><span>Approval Time</span><strong>3.1 hrs</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Trusted by modern teams">
          <span className="trust-label">Built for ambitious brand, media, and growth teams</span>
          <div className="trust-marquee">
            <div className="trust-track">
              {trustLogos.concat(trustLogos).map((logo, index) => (
                <span key={`${logo}-${index}`}>{logo}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section split-section studio-section" id="studio">
          <div className="split-copy reveal-up">
            <SectionTitle
              eyebrow="Prompt Studio"
              title="Guide the full campaign from a single living brief."
              copy="Instead of juggling separate tools for stills, motion, voice, and exports, Quantora AI keeps the creative system connected from prompt to delivery."
            />

            <div className="studio-grid">
              {studioHighlights.map((item) => (
                <StudioCard key={item.title} {...item} />
              ))}
            </div>
          </div>

          <PromptConsole briefs={briefCycles} />
        </section>

        <section className="section" id="platform">
          <SectionTitle
            eyebrow="Product Suite"
            title="Six premium product lanes inside one AI workspace."
            copy="Switch between generators and orchestration tools without leaving the flow. Photo and video generation are first-class citizens, backed by brand control, avatar production, and automation layers."
          />
          <ProductTabs tabs={productTabs} />
        </section>

        <section className="section" id="use-cases">
          <SectionTitle
            eyebrow="Use Cases"
            title="Built for commerce launches, SaaS storytelling, and agency-grade delivery."
            copy="The product story feels stronger when visitors can instantly map Quantora AI to real teams, real outputs, and real campaign pressure."
            align="center"
          />
          <UseCaseShowcase cases={useCases} />
        </section>

        <section className="section" id="workflow">
          <SectionTitle
            eyebrow="Workflow"
            title="A clean creative pipeline from prompt to approved campaign."
            copy="Quantora AI is designed for teams that need speed without sacrificing polish."
            align="center"
          />
          <div className="workflow-grid">
            {workflowSteps.map((item, index) => (
              <WorkflowCard key={item.title} step={`0${index + 1}`} {...item} />
            ))}
          </div>
        </section>

        <section className="section split-section" id="results">
          <div className="split-copy reveal-up">
            <SectionTitle
              eyebrow="Impact"
              title="Professional output that feels curated, not autogenerated."
              copy="The site experience mirrors the product promise: refined surfaces, bold motion, and clear messaging for enterprise-grade generative workflows."
            />
            <div className="feature-panel">
              <div className="feature-line"><span>Photo realism tuned for launches</span><strong>Editorial-grade scenes</strong></div>
              <div className="feature-line"><span>AI video generator with shot planning</span><strong>Storyboard to motion</strong></div>
              <div className="feature-line"><span>Brand-safe rules and style memory</span><strong>Locked visual identity</strong></div>
            </div>
          </div>

          <div className="impact-grid">
            {impactHighlights.map((item) => (
              <ImpactCard key={item.title} {...item} />
            ))}
          </div>
        </section>

        <section className="section" id="pricing">
          <SectionTitle
            eyebrow="Pricing"
            title="Choose the operating model that matches your team."
            copy="Flexible packages for emerging teams, brand studios, and enterprise creative operations."
            align="center"
          />
          <div className="pricing-grid">
            {pricingTiers.map((tier) => (
              <PricingCard key={tier.name} {...tier} />
            ))}
          </div>
        </section>

        <section className="section reviews-layout" id="reviews">
          <div>
            <SectionTitle
              eyebrow="Client Voices"
              title="Trusted by teams that need to move fast and still look world-class."
              copy="The website is positioned for agencies, SaaS brands, e-commerce teams, and internal creative departments."
            />
            <div className="testimonial-grid">
              {testimonials.map((item) => (
                <TestimonialCard key={item.name} {...item} />
              ))}
            </div>
          </div>

          <div className="faq-panel reveal-up">
            <span className="eyebrow">FAQ</span>
            <h2>Everything needed to pitch, onboard, and launch.</h2>
            <div className="faq-list">
              {faqs.map((item) => (
                <details key={item.question} className="faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="cta-panel reveal-up">
            <div className="cta-copy">
              <span className="eyebrow">Start Building</span>
              <h2>Launch a polished AI creative website around the Quantora AI brand.</h2>
              <p>
                This new React build gives you a premium marketing presence with a custom logo,
                animated sections, and dedicated product lanes for AI photo and video generation.
              </p>
            </div>

            <div className="cta-actions">
              <a className="button primary" href="#home">Return to Top</a>
              <a className="button ghost" href="mailto:hello@quantoraai.com">hello@quantoraai.com</a>
            </div>

            <div className="cta-mini-grid">
              <div><strong>Photo Generator</strong><span>Catalog, lifestyle, and ad-ready product scenes.</span></div>
              <div><strong>Video Generator</strong><span>Cinematic teaser clips and social-first motion assets.</span></div>
              <div><strong>Creative Ops</strong><span>Approvals, exports, and brand governance in one layer.</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <QuantoraLogo />
          <p>Quantora AI, a premium generative platform for modern visual teams.</p>
        </div>
        <div className="footer-links">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}

export default App;
