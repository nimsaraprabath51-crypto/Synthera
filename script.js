const content = {
  navigationLinks: [
    { label: 'Platform', href: '#platform' },
    { label: 'Studio', href: '#studio' },
    { label: 'Generators', href: '#generators' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ],
  trustLogos: [
    'Northstar Media',
    'Helio Retail',
    'Atlas Motion',
    'Lumen Commerce',
    'Peakframe Studio',
    'Meridian Labs',
  ],
  metrics: [
    { value: '4.8x', label: 'faster campaign assembly' },
    { value: '98%', label: 'brand alignment score' },
    { value: '72 hrs', label: 'saved per launch sprint' },
    { value: '1 suite', label: 'for image, video, and ops' },
  ],
  studioHighlights: [
    {
      title: 'One brief, many surfaces',
      copy: 'Write the story once, then branch it into images, short-form video, avatar explainers, and launch assets.',
    },
    {
      title: 'Brand-aware prompt memory',
      copy: 'Keep tone, palette, materials, and art direction locked even as teams generate dozens of new directions.',
    },
    {
      title: 'Approval-ready outputs',
      copy: 'Build a clean handoff for founders, clients, marketing teams, and paid media owners without extra formatting work.',
    },
    {
      title: 'Visual polish at speed',
      copy: 'The workflow is designed to feel premium from the first prompt to the final exported campaign pack.',
    },
  ],
  briefCycles: [
    {
      id: 'launch-film',
      label: 'Launch Film',
      mode: 'Video + Photo',
      title: 'Build a luxury launch story with synced video motion and product stills.',
      prompt:
        'Create a premium skincare launch campaign with satin shadows, glass reflections, high-end product closeups, and short cinematic video cuts for social, web, and paid media.',
      tags: ['Cinematic video', 'Editorial photo', 'Brand-safe palette', 'Social exports'],
      stages: [
        { name: 'Brief parsing', status: 'Brand context ready', progress: 100 },
        { name: 'Photo direction', status: 'Scene variants generated', progress: 88 },
        { name: 'Video motion pass', status: 'Storyboarding in progress', progress: 72 },
        { name: 'Export packaging', status: 'Queued for approval', progress: 54 },
      ],
      outputs: [
        { label: 'Hero stills', value: '18' },
        { label: 'Video cuts', value: '6' },
        { label: 'Channel pack', value: '12 sizes' },
      ],
    },
    {
      id: 'retail-drop',
      label: 'Retail Drop',
      mode: 'Catalog + Ads',
      title: 'Generate a multi-channel retail drop around a single product release.',
      prompt:
        'Produce a sharp retail launch for a new wearable device with premium packshots, storefront hero banners, in-app promo frames, and high-conversion product video snippets.',
      tags: ['Catalog scenes', 'Marketplace banners', 'Retail storytelling', 'Conversion-first'],
      stages: [
        { name: 'SKU sync', status: 'Product data connected', progress: 100 },
        { name: 'Scene rendering', status: 'Lifestyle outputs building', progress: 81 },
        { name: 'Video teaser pass', status: 'Motion styles selected', progress: 66 },
        { name: 'Export routing', status: 'CMS handoff prepared', progress: 59 },
      ],
      outputs: [
        { label: 'Product scenes', value: '24' },
        { label: 'Promo loops', value: '4' },
        { label: 'Store surfaces', value: '9' },
      ],
    },
    {
      id: 'saas-campaign',
      label: 'SaaS Campaign',
      mode: 'Avatar + Web',
      title: 'Launch a product update with avatar explainers, interface shots, and web visuals.',
      prompt:
        'Create a polished SaaS launch campaign using a confident avatar presenter, modern interface imagery, animated announcement clips, and branded page visuals for a product release.',
      tags: ['Avatar video', 'Product storytelling', 'UI framing', 'Launch messaging'],
      stages: [
        { name: 'Message framing', status: 'Positioning approved', progress: 100 },
        { name: 'Avatar recording', status: 'Voice and scene render', progress: 84 },
        { name: 'Visual system', status: 'Web graphics assembled', progress: 78 },
        { name: 'Launch pack', status: 'Sales and web exports pending', progress: 63 },
      ],
      outputs: [
        { label: 'Avatar scenes', value: '7' },
        { label: 'Web visuals', value: '15' },
        { label: 'Announcement edits', value: '5' },
      ],
    },
  ],
  productTabs: [
    {
      id: 'photo',
      label: 'Photo Generator',
      badge: 'Image AI',
      eyebrow: 'Studio-grade imaging',
      title: 'Generate premium AI product photography with consistent art direction.',
      description:
        'Build polished packshots, editorial scenes, and campaign-ready stills with brand-aware lighting, materials, and composition controls.',
      highlights: [
        'Reference-lock packaging and product geometry for clean e-commerce output.',
        'Swap environments, props, and seasonal styling without reshooting.',
        'Export hero images, storefront banners, and paid-social crops in one run.',
      ],
      previewTitle: 'Visual Output Stack',
      previewTag: 'Photo pipeline',
      modules: [
        { label: 'Scene Modes', value: 'Catalog, editorial, lifestyle' },
        { label: 'Material Fidelity', value: 'Glass, satin, chrome, liquid' },
        { label: 'Brand Memory', value: 'Color and packaging locks' },
      ],
      stats: [
        { label: 'Average render time', value: '7s' },
        { label: 'Aspect ratios', value: '12 presets' },
        { label: 'Approval-ready exports', value: '1 click' },
      ],
    },
    {
      id: 'video',
      label: 'Video Generator',
      badge: 'Motion AI',
      eyebrow: 'Cinematic motion engine',
      title: 'Turn prompts into launch films, product teasers, and social-first shorts.',
      description:
        'Plan sequences, camera moves, transitions, and captions from a single workflow designed for commercial storytelling and performance media.',
      highlights: [
        'Create vertical reels, widescreen hero films, and cutdowns in parallel.',
        'Use shot planning prompts for smoother sequencing and stronger narrative flow.',
        'Keep product styling aligned across stills and motion for unified campaigns.',
      ],
      previewTitle: 'Motion Delivery Board',
      previewTag: 'Video pipeline',
      modules: [
        { label: 'Shot Planning', value: 'Scene arcs and camera cues' },
        { label: 'Motion Styles', value: 'Clean, cinematic, energetic' },
        { label: 'Audio Layering', value: 'Voice, music, captions' },
      ],
      stats: [
        { label: 'Clip durations', value: '6s to 90s' },
        { label: 'Story variants', value: '24 per brief' },
        { label: 'Export formats', value: 'Social + web + ads' },
      ],
    },
    {
      id: 'avatar',
      label: 'Avatar Studio',
      badge: 'Voice + Face',
      eyebrow: 'Synthetic spokespersons',
      title: 'Produce polished avatar explainers and branded voiceovers on demand.',
      description:
        'Create digital presenters for onboarding, product demos, internal walkthroughs, and support content without sacrificing tone or visual consistency.',
      highlights: [
        'Generate spokesperson-led explainers for product and onboarding flows.',
        'Localize scripts and voiceovers for multi-market launches.',
        'Match wardrobe, backdrops, and brand palette across campaigns.',
      ],
      previewTitle: 'Avatar Production Flow',
      previewTag: 'Spokesperson studio',
      modules: [
        { label: 'Voice Profiles', value: 'Brand-calibrated tone packs' },
        { label: 'Localization', value: '12 launch languages' },
        { label: 'Scene Presets', value: 'Demo, social, webinar, support' },
      ],
      stats: [
        { label: 'Voice turnaround', value: '3 min' },
        { label: 'Scene templates', value: '40+' },
        { label: 'Localization accuracy', value: '97%' },
      ],
    },
    {
      id: 'brand',
      label: 'Brand Engine',
      badge: 'Governance',
      eyebrow: 'Identity memory system',
      title: 'Lock your palette, packaging, typography, and visual rules into every generation.',
      description:
        'Quantora AI keeps the entire visual stack coherent with guidelines that travel through image prompts, video scenes, and exported campaign assets.',
      highlights: [
        'Set reusable brand boards with materials, mood, and forbidden styles.',
        'Apply approval gates before anything reaches clients or paid media.',
        'Track version history so teams can iterate confidently at speed.',
      ],
      previewTitle: 'Brand Guardrails',
      previewTag: 'Identity control',
      modules: [
        { label: 'Style Boards', value: 'Palette, type, texture rules' },
        { label: 'Approvals', value: 'Roles, comments, sign-off states' },
        { label: 'Version Memory', value: 'Reusable creative history' },
      ],
      stats: [
        { label: 'Rule collections', value: 'Unlimited' },
        { label: 'Rejected drift', value: '-83%' },
        { label: 'Reusable templates', value: '120+' },
      ],
    },
    {
      id: 'campaign',
      label: 'Campaign OS',
      badge: 'Launch Ops',
      eyebrow: 'Orchestrated delivery',
      title: 'Coordinate prompts, approvals, exports, and channel deliverables from one hub.',
      description:
        'From concept to launch day, map every creative asset to a timeline so your team can move with clarity instead of chasing versions across tools.',
      highlights: [
        'Bundle copy, visuals, and motion into one campaign record.',
        'Trigger export packs for paid social, email, web, and marketplace channels.',
        'Keep stakeholders aligned with a timeline built for approvals and velocity.',
      ],
      previewTitle: 'Launch Workspace',
      previewTag: 'Operations layer',
      modules: [
        { label: 'Brief Rooms', value: 'Shared prompts and references' },
        { label: 'Exports', value: 'Channel-ready deliverables' },
        { label: 'Timelines', value: 'Milestones and live statuses' },
      ],
      stats: [
        { label: 'Channels per launch', value: '18' },
        { label: 'Approval rounds', value: '-42%' },
        { label: 'Team visibility', value: 'Real-time' },
      ],
    },
    {
      id: 'api',
      label: 'API Control',
      badge: 'Developer Ready',
      eyebrow: 'Programmable workflows',
      title: 'Connect Quantora AI to your internal systems and automate creative generation.',
      description:
        'Expose content pipelines to e-commerce, DAM, CMS, and production systems so assets can be generated, reviewed, and delivered automatically.',
      highlights: [
        'Trigger product photo and video generation from new SKU events.',
        'Send approved assets directly into CMS and ad platforms.',
        'Use granular permissions for agencies, internal teams, and clients.',
      ],
      previewTitle: 'Automation Layer',
      previewTag: 'Developer surface',
      modules: [
        { label: 'API Endpoints', value: 'Prompt, render, approve, export' },
        { label: 'Webhooks', value: 'Launch-ready event streams' },
        { label: 'Access Control', value: 'Scoped keys and roles' },
      ],
      stats: [
        { label: 'Integrations', value: 'CMS, DAM, CRM' },
        { label: 'Automation savings', value: '35 hrs/week' },
        { label: 'Deployment model', value: 'Cloud or private stack' },
      ],
    },
  ],
  useCases: [
    {
      id: 'commerce',
      label: 'Commerce Brand',
      industry: 'Retail + DTC',
      eyebrow: 'Use Case 01',
      title: 'Launch fast-moving retail campaigns without rebuilding assets for every channel.',
      summary:
        'Quantora AI helps commerce teams create product photos, short-form videos, storefront banners, and paid media variations from one source brief.',
      metrics: [
        { label: 'Launch speed', value: '3.4x faster' },
        { label: 'Visual variants', value: '40+' },
        { label: 'Approval cycle', value: '-38%' },
      ],
      deliverables: [
        'Product hero photography with brand-safe scene control',
        'AI video generator outputs for social, ads, and storefront loops',
        'Marketplace, email, and web exports from one campaign package',
      ],
    },
    {
      id: 'saas',
      label: 'SaaS Team',
      industry: 'Software',
      eyebrow: 'Use Case 02',
      title: 'Turn product launches into a polished visual story across marketing and sales.',
      summary:
        'Create avatar explainers, feature visuals, launch motion assets, and landing page campaigns without waiting on separate design queues.',
      metrics: [
        { label: 'Explainer turnaround', value: 'Same day' },
        { label: 'Launch assets', value: '25+' },
        { label: 'Team handoff', value: 'One workspace' },
      ],
      deliverables: [
        'Avatar-led explainers and demo scenes for announcements',
        'Website visuals and social cutdowns tied to the same release',
        'Reusable brand memory across future product launches',
      ],
    },
    {
      id: 'agency',
      label: 'Creative Agency',
      industry: 'Studio + Client Work',
      eyebrow: 'Use Case 03',
      title: 'Pitch more concepts, keep stronger control, and approve work with less friction.',
      summary:
        'Agencies can build rapid concept boards, photo and video variations, and client-ready exports while keeping every brand separated and trackable.',
      metrics: [
        { label: 'Concept rounds', value: '3x more' },
        { label: 'Client exports', value: 'Instant' },
        { label: 'Brand control', value: 'Per account' },
      ],
      deliverables: [
        'Client-specific style boards and protected visual rules',
        'Photo, video, and pitch outputs tied to a single campaign thread',
        'Approval routing for strategists, designers, and end clients',
      ],
    },
  ],
  workflowSteps: [
    {
      title: 'Frame the brief',
      copy: 'Start with product context, campaign goals, audience, and visual direction so every generator inherits the same creative intent.',
    },
    {
      title: 'Generate and compare',
      copy: 'Produce photo sets, video cuts, or avatar scripts in parallel, then compare variations inside a unified decision surface.',
    },
    {
      title: 'Review and refine',
      copy: 'Apply brand rules, client comments, and approval routing before a final export pack is prepared for the selected channels.',
    },
    {
      title: 'Ship everywhere',
      copy: 'Publish polished outputs for paid media, product pages, social, email, and internal teams without rebuilding assets in separate tools.',
    },
  ],
  impactHighlights: [
    {
      value: '95%',
      title: 'Less busywork',
      copy: 'Reduce repetitive asset resizing, version chasing, and manual scene rebuilding across channels.',
    },
    {
      value: '3x',
      title: 'More launch concepts',
      copy: 'Teams can explore more visual directions before approval deadlines start to squeeze the timeline.',
    },
    {
      value: '24/7',
      title: 'Always-on production',
      copy: 'Quantora AI keeps creative generation moving even when designers and marketers are offline.',
    },
    {
      value: '1 system',
      title: 'Unified presentation',
      copy: 'Photo, video, avatar, and campaign operations live inside one premium interface instead of a patchwork stack.',
    },
  ],
  pricingTiers: [
    {
      name: 'Starter Studio',
      price: '$49/mo',
      description: 'For solo founders and small teams exploring premium AI visuals.',
      cta: 'Start Starter',
      featured: false,
      features: [
        'AI photo generator access',
        'Basic AI video exports',
        'Five active brand boards',
        'Standard render queue',
      ],
    },
    {
      name: 'Growth Suite',
      price: '$149/mo',
      description: 'For marketing teams that need stronger output control and collaboration.',
      cta: 'Choose Growth',
      featured: true,
      features: [
        'Advanced photo and video generators',
        'Avatar studio and launch workflows',
        'Team approvals and comments',
        'Priority rendering and export packs',
      ],
    },
    {
      name: 'Enterprise OS',
      price: 'Custom',
      description: 'For brands and agencies running larger creative systems with governance.',
      cta: 'Talk to Sales',
      featured: false,
      features: [
        'Private brand engine and rule sets',
        'API access and workflow automations',
        'SSO, audit logs, and private deployment options',
        'Dedicated onboarding and creative strategy',
      ],
    },
  ],
  testimonials: [
    {
      quote:
        'Quantora AI gave us a way to concept, render, and ship campaign assets at a pace our old stack could not touch.',
      name: 'Ariana Wells',
      role: 'Creative Director, Peakframe Studio',
    },
    {
      quote:
        'The AI photo generator replaced multiple reshoots, and the video generator let us launch paid social variations in the same week.',
      name: 'Marcus Chen',
      role: 'Growth Lead, Helio Retail',
    },
    {
      quote:
        'It feels enterprise-ready but still elegant. The product tabs make the platform easy to understand instantly.',
      name: 'Nadia Romero',
      role: 'Brand Ops Manager, Meridian Labs',
    },
  ],
  faqs: [
    {
      question: 'Can Quantora AI create both image and video assets?',
      answer:
        'Yes. The site highlights dedicated AI photo and AI video generators, plus supporting tools for avatars, brand rules, campaign ops, and API automation.',
    },
    {
      question: 'Does this version use plain HTML, CSS, and JavaScript?',
      answer:
        'Yes. The page is now rendered as a static site with a standalone HTML file, one CSS file, and one JavaScript file for interactivity.',
    },
    {
      question: 'Does the design support mobile screens?',
      answer:
        'Yes. The layout uses responsive grids, adaptive navigation, and stack-friendly cards so the experience remains strong across desktop and mobile viewports.',
    },
    {
      question: 'Can this still evolve into a larger website later?',
      answer:
        'Yes. The static build keeps its data and render logic organized so it can grow into a larger multi-page site or dashboard over time.',
    },
  ],
};

const state = {
  activeBriefIndex: 0,
  activeProductIndex: 0,
  activeUseCaseIndex: 0,
};

function logoMarkup() {
  return `
    <div class="quantora-logo">
      <svg viewBox="0 0 90 90" class="quantora-mark" aria-hidden="true">
        <circle cx="45" cy="45" r="36" fill="rgba(8, 21, 31, 0.72)" stroke="#84f7ff" stroke-width="2.2"></circle>
        <path d="M45 18C58.8 18 70 29.2 70 43C70 56.8 58.8 68 45 68C31.2 68 20 56.8 20 43C20 29.2 31.2 18 45 18Z" fill="none" stroke="#2ed7c4" stroke-width="5.5" stroke-linecap="round"></path>
        <path d="M57 58L69 70" fill="none" stroke="#ffc76b" stroke-width="5.5" stroke-linecap="round"></path>
        <circle cx="45" cy="43" r="11.5" fill="#84f7ff" opacity="0.95"></circle>
      </svg>
      <span class="quantora-wordmark">
        <strong>Quantora AI</strong>
        <small>Creative Intelligence</small>
      </span>
    </div>
  `;
}

function renderNavigation() {
  document.getElementById('primary-nav').innerHTML = content.navigationLinks
    .map((link) => `<a href="${link.href}">${link.label}</a>`)
    .join('');

  document.getElementById('footer-links').innerHTML = content.navigationLinks
    .map((link) => `<a href="${link.href}">${link.label}</a>`)
    .join('');
}

function renderBranding() {
  document.getElementById('top-brand').innerHTML = logoMarkup();
  document.getElementById('footer-brand').innerHTML = `
    ${logoMarkup()}
    <p>Quantora AI, a premium generative platform for modern visual teams.</p>
  `;
}

function renderMetrics() {
  document.getElementById('hero-metrics').innerHTML = content.metrics
    .map(
      (metric) => `
        <div class="metric-card">
          <strong>${metric.value}</strong>
          <span>${metric.label}</span>
        </div>
      `
    )
    .join('');
}

function renderTrustLogos() {
  const repeatedLogos = content.trustLogos.concat(content.trustLogos);
  document.getElementById('trust-track').innerHTML = repeatedLogos
    .map((logo) => `<span>${logo}</span>`)
    .join('');
}

function renderStudioHighlights() {
  document.getElementById('studio-highlights').innerHTML = content.studioHighlights
    .map(
      (item) => `
        <article class="studio-card reveal-up">
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderPromptConsole() {
  const brief = content.briefCycles[state.activeBriefIndex];

  document.getElementById('prompt-console').innerHTML = `
    <div class="prompt-console reveal-up">
      <div class="prompt-nav" aria-label="Prompt scenarios">
        ${content.briefCycles
          .map(
            (item, index) => `
              <button
                type="button"
                class="prompt-chip ${index === state.activeBriefIndex ? 'active' : ''}"
                data-brief-index="${index}"
              >
                <span>${item.label}</span>
                <small>${item.mode}</small>
              </button>
            `
          )
          .join('')}
      </div>

      <div class="prompt-surface">
        <div class="prompt-copy">
          <span class="eyebrow soft">Prompt Studio</span>
          <h3>${brief.title}</h3>
          <p>${brief.prompt}</p>
          <div class="tag-row">
            ${brief.tags.map((tag) => `<span class="soft-tag">${tag}</span>`).join('')}
          </div>
        </div>

        <div class="stage-list">
          ${brief.stages
            .map(
              (stage) => `
                <div class="stage-row">
                  <div class="stage-labels">
                    <strong>${stage.name}</strong>
                    <span>${stage.status}</span>
                  </div>
                  <div class="stage-bar">
                    <span style="width: ${stage.progress}%"></span>
                  </div>
                </div>
              `
            )
            .join('')}
        </div>

        <div class="output-grid">
          ${brief.outputs
            .map(
              (output) => `
                <div class="output-card">
                  <span>${output.label}</span>
                  <strong>${output.value}</strong>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}

function renderProductTabs() {
  const tab = content.productTabs[state.activeProductIndex];

  document.getElementById('product-tabs').innerHTML = `
    <div class="suite-shell" id="generators">
      <div class="tab-list" role="tablist" aria-label="Quantora AI product suite">
        ${content.productTabs
          .map(
            (item, index) => `
              <button
                type="button"
                id="tab-${item.id}"
                role="tab"
                aria-controls="panel-${item.id}"
                aria-selected="${index === state.activeProductIndex}"
                class="tab-chip ${index === state.activeProductIndex ? 'active' : ''}"
                data-product-index="${index}"
              >
                <span>${item.label}</span>
                <small>${item.badge}</small>
              </button>
            `
          )
          .join('')}
      </div>

      <div class="suite-grid" id="panel-${tab.id}" role="tabpanel" aria-labelledby="tab-${tab.id}">
        <article class="suite-card suite-copy reveal-up">
          <span class="eyebrow soft">${tab.eyebrow}</span>
          <h3>${tab.title}</h3>
          <p>${tab.description}</p>
          <ul class="list-stack">
            ${tab.highlights.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>

        <article class="suite-card suite-preview reveal-up delay-1">
          <div class="preview-topline">
            <span>${tab.previewTitle}</span>
            <strong>${tab.previewTag}</strong>
          </div>

          <div class="preview-stack">
            <div class="module-grid">
              ${tab.modules
                .map(
                  (module) => `
                    <div class="module-card">
                      <span>${module.label}</span>
                      <strong>${module.value}</strong>
                    </div>
                  `
                )
                .join('')}
            </div>

            <div class="stat-grid">
              ${tab.stats
                .map(
                  (stat) => `
                    <div class="stat-card">
                      <strong>${stat.value}</strong>
                      <span>${stat.label}</span>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>
        </article>
      </div>
    </div>
  `;
}

function renderUseCases() {
  const useCase = content.useCases[state.activeUseCaseIndex];

  document.getElementById('usecase-showcase').innerHTML = `
    <div class="usecase-shell">
      <div class="usecase-list" role="tablist" aria-label="Quantora AI use cases">
        ${content.useCases
          .map(
            (item, index) => `
              <button
                type="button"
                id="usecase-tab-${item.id}"
                role="tab"
                aria-controls="usecase-panel-${item.id}"
                aria-selected="${index === state.activeUseCaseIndex}"
                class="usecase-chip ${index === state.activeUseCaseIndex ? 'active' : ''}"
                data-usecase-index="${index}"
              >
                <span>${item.label}</span>
                <small>${item.industry}</small>
              </button>
            `
          )
          .join('')}
      </div>

      <article
        class="usecase-preview reveal-up"
        id="usecase-panel-${useCase.id}"
        role="tabpanel"
        aria-labelledby="usecase-tab-${useCase.id}"
      >
        <span class="eyebrow soft">${useCase.eyebrow}</span>
        <h3>${useCase.title}</h3>
        <p>${useCase.summary}</p>

        <div class="usecase-metric-grid">
          ${useCase.metrics
            .map(
              (metric) => `
                <div class="usecase-metric">
                  <strong>${metric.value}</strong>
                  <span>${metric.label}</span>
                </div>
              `
            )
            .join('')}
        </div>

        <ul class="list-stack">
          ${useCase.deliverables.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </article>
    </div>
  `;
}

function renderWorkflow() {
  document.getElementById('workflow-grid').innerHTML = content.workflowSteps
    .map(
      (item, index) => `
        <article class="workflow-card reveal-up">
          <span class="workflow-step">0${index + 1}</span>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderImpact() {
  document.getElementById('impact-grid').innerHTML = content.impactHighlights
    .map(
      (item) => `
        <article class="impact-card reveal-up">
          <span class="impact-value">${item.value}</span>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderPricing() {
  document.getElementById('pricing-grid').innerHTML = content.pricingTiers
    .map(
      (tier) => `
        <article class="pricing-card reveal-up ${tier.featured ? 'featured' : ''}">
          <div class="pricing-header">
            <div>
              <span class="pricing-name">${tier.name}</span>
              <h3>${tier.price}</h3>
            </div>
            ${tier.featured ? '<span class="pricing-badge">Most Popular</span>' : ''}
          </div>
          <p class="pricing-copy">${tier.description}</p>
          <a class="button ${tier.featured ? 'primary' : 'ghost'} block" href="#contact">${tier.cta}</a>
          <ul class="list-stack">
            ${tier.features.map((feature) => `<li>${feature}</li>`).join('')}
          </ul>
        </article>
      `
    )
    .join('');
}

function renderTestimonials() {
  document.getElementById('testimonial-grid').innerHTML = content.testimonials
    .map(
      (item) => `
        <article class="testimonial-card reveal-up">
          <p>${item.quote}</p>
          <div class="testimonial-meta">
            <strong>${item.name}</strong>
            <span>${item.role}</span>
          </div>
        </article>
      `
    )
    .join('');
}

function renderFaqs() {
  document.getElementById('faq-list').innerHTML = content.faqs
    .map(
      (item) => `
        <details class="faq-item">
          <summary>${item.question}</summary>
          <p>${item.answer}</p>
        </details>
      `
    )
    .join('');
}

function bindEvents() {
  document.body.addEventListener('click', (event) => {
    const briefButton = event.target.closest('[data-brief-index]');
    if (briefButton) {
      state.activeBriefIndex = Number(briefButton.dataset.briefIndex);
      renderPromptConsole();
      return;
    }

    const productButton = event.target.closest('[data-product-index]');
    if (productButton) {
      state.activeProductIndex = Number(productButton.dataset.productIndex);
      renderProductTabs();
      return;
    }

    const useCaseButton = event.target.closest('[data-usecase-index]');
    if (useCaseButton) {
      state.activeUseCaseIndex = Number(useCaseButton.dataset.usecaseIndex);
      renderUseCases();
    }
  });
}

function startBriefRotation() {
  window.setInterval(() => {
    state.activeBriefIndex = (state.activeBriefIndex + 1) % content.briefCycles.length;
    renderPromptConsole();
  }, 4200);
}

function init() {
  renderBranding();
  renderNavigation();
  renderMetrics();
  renderTrustLogos();
  renderStudioHighlights();
  renderPromptConsole();
  renderProductTabs();
  renderUseCases();
  renderWorkflow();
  renderImpact();
  renderPricing();
  renderTestimonials();
  renderFaqs();
  bindEvents();
  startBriefRotation();
}

document.addEventListener('DOMContentLoaded', init);
