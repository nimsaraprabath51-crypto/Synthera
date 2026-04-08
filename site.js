const siteContent = {};

siteContent.pages = [
  { id: 'home', label: 'Home', href: 'index.html' },
  { id: 'studio', label: 'Studio', href: 'studio.html' },
  { id: 'generators', label: 'Generators', href: 'generators.html' },
  { id: 'solutions', label: 'Solutions', href: 'solutions.html' },
  { id: 'pricing', label: 'Pricing', href: 'pricing.html' },
];

siteContent.trustLogos = [
  'Northstar Media',
  'Helio Retail',
  'Atlas Motion',
  'Lumen Commerce',
  'Peakframe Studio',
  'Meridian Labs',
];

siteContent.metrics = [
  { value: '4.8x', label: 'faster campaign assembly' },
  { value: '98%', label: 'brand alignment score' },
  { value: '72 hrs', label: 'saved per launch sprint' },
  { value: '1 suite', label: 'for image, video, and ops' },
];

siteContent.pathways = [
  {
    index: '01',
    title: 'Studio',
    copy: 'A structured command layer for prompt orchestration, workflow shaping, and launch direction.',
    href: 'studio.html',
    cta: 'Open Studio',
  },
  {
    index: '02',
    title: 'Generators',
    copy: 'Explore AI photo, AI video, avatar, brand, campaign, and developer surfaces separately.',
    href: 'generators.html',
    cta: 'See Generators',
  },
  {
    index: '03',
    title: 'Solutions',
    copy: 'Map the platform to commerce brands, SaaS teams, agencies, and internal creative ops.',
    href: 'solutions.html',
    cta: 'View Solutions',
  },
  {
    index: '04',
    title: 'Pricing',
    copy: 'A cleaner buying path with monthly and yearly modes for a more polished sales experience.',
    href: 'pricing.html',
    cta: 'See Pricing',
  },
  {
    index: '05',
    title: 'Home',
    copy: 'The new landing page introduces the brand with deeper contrast and stronger visual hierarchy.',
    href: 'index.html',
    cta: 'Back Home',
  },
];

siteContent.homeSpotlights = [
  {
    title: 'Clearer visual system',
    copy: 'Refined contrast, calmer surfaces, and cleaner spacing give the site a more deliberate product identity.',
  },
  {
    title: 'Multi-page structure',
    copy: 'People can now navigate the product story page by page instead of being forced through one long scroll.',
  },
  {
    title: 'Focused experiences',
    copy: 'Each page now has a clear purpose: studio flow, generator products, solution fit, or buying decisions.',
  },
  {
    title: 'More custom interaction',
    copy: 'Prompt rotation, product tabs, use-case switching, and pricing mode changes add more polished behavior.',
  },
];

siteContent.studioHighlights = [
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
];

siteContent.briefCycles = [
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
];

siteContent.workflowSteps = [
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
];

siteContent.studioLanes = [
  {
    title: 'Creative direction lane',
    copy: 'Keep concept language, mood, references, and product framing aligned before rendering begins.',
  },
  {
    title: 'Production lane',
    copy: 'Run stills, motion, avatars, and exports as connected stages instead of unrelated one-off tasks.',
  },
  {
    title: 'Approval lane',
    copy: 'Give stakeholders a cleaner view of what changed, what is ready, and what still needs sign-off.',
  },
];

const siteState = {
  activeBriefIndex: 0,
  activeProductIndex: 0,
  activeUseCaseIndex: 0,
  billingMode: 'monthly',
  activePhotoRequestId: '',
  photoStageIndex: -1,
  photoHistory: [],
};

const photoGeneratorPresets = {
  luxury:
    'luxury product photography, dark premium background, cinematic rim lighting, tactile materials, elegant reflections',
  editorial:
    'editorial fashion photography, moody studio lighting, realistic skin texture, premium magazine styling',
  portrait:
    'professional portrait photography, natural facial detail, cinematic color grading, realistic lens depth',
  architecture:
    'architectural interior photography, realistic materials, controlled contrast, premium lighting design',
};

const photoFramingPresets = {
  square: 'balanced square composition',
  portrait: 'vertical portrait composition',
  landscape: 'wide cinematic composition',
  closeup: 'high-detail close-up framing',
};

const photoFramingDetails = {
  square: { ratio: '1:1', label: 'Square composition' },
  portrait: { ratio: '4:5', label: 'Portrait composition' },
  landscape: { ratio: '16:9', label: 'Landscape composition' },
  closeup: { ratio: '3:4', label: 'Close-up composition' },
};

const photoRenderStages = [
  {
    title: 'Validate brief',
    detail: 'Checking subject, material, lighting, and composition instructions.',
  },
  {
    title: 'Assemble scene',
    detail: 'Preparing the composition and visual structure for the render.',
  },
  {
    title: 'Render detail',
    detail: 'Applying realism, texture, contrast, and lighting refinement.',
  },
  {
    title: 'Finalize output',
    detail: 'Finishing the live image and preparing it for review.',
  },
];

const samplePhotoPrompt =
  'A premium silver perfume bottle resting on dark volcanic stone with cinematic highlights, subtle smoke, and luxury editorial shadows';

let revealObserver;
let titleObserver;
let photoPipelineTimer;

function byId(id) {
  return document.getElementById(id);
}

function escapeHtml(value = '') {
  return value.replace(/[&<>"']/g, (character) => {
    const entityMap = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entityMap[character] || character;
  });
}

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

function injectExperienceChrome() {
  if (!byId('page-transition-overlay')) {
    const transition = document.createElement('div');
    transition.id = 'page-transition-overlay';
    transition.className = 'page-transition-overlay';
    document.body.prepend(transition);
  }

  if (!sessionStorage.getItem('quantora-welcome-seen')) {
    const overlay = document.createElement('div');
    overlay.id = 'welcome-overlay';
    overlay.className = 'welcome-overlay';
    overlay.innerHTML = `
      <div class="welcome-card">
        <div class="welcome-mark">${logoMarkup()}</div>
        <span class="eyebrow">Welcome To Quantora AI</span>
        <h2>Structured creative production for image, video, and launch systems.</h2>
        <div class="welcome-progress"><span></span></div>
      </div>
    `;
    document.body.appendChild(overlay);
    sessionStorage.setItem('quantora-welcome-seen', '1');

    window.setTimeout(() => {
      overlay.classList.add('is-exit');
    }, 1800);

    window.setTimeout(() => {
      overlay.remove();
    }, 2700);
  }
}

function shouldUsePageTransition(link, event) {
  const href = link.getAttribute('href');
  if (!href) return false;
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }
  if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http')) {
    return false;
  }
  if (!href.endsWith('.html')) return false;

  const current = window.location.pathname.split('/').pop() || 'index.html';
  return href !== current;
}

function startPageTransition(href) {
  const overlay = byId('page-transition-overlay');
  if (overlay) {
    overlay.classList.add('is-transitioning');
  }
  window.setTimeout(() => {
    window.location.href = href;
  }, 320);
}

function prepareRevealObserver() {
  if (revealObserver) return;
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
  );
}

function prepareTitleObserver() {
  if (titleObserver) return;
  titleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('title-inview');
          titleObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
  );
}

function setupRevealAnimations(scope = document) {
  prepareRevealObserver();
  scope.querySelectorAll('.reveal-up:not([data-reveal-ready])').forEach((element) => {
    element.dataset.revealReady = 'true';
    revealObserver.observe(element);
  });
}

function setupTitleAnimations(scope = document) {
  prepareTitleObserver();
  const selector = [
    '.page-copy h1',
    '.section-title h2',
    '.page-banner h2',
    '.suite-copy h3',
    '.prompt-copy h3',
    '.usecase-preview h3',
    '.pathway-link h3',
    '.spotlight-card h3',
    '.studio-card h3',
    '.mini-panel h3',
    '.workflow-card h3',
    '.faq-panel h2',
  ].join(', ');

  scope.querySelectorAll(selector).forEach((title) => {
    if (title.dataset.titleReady) return;

    const text = title.textContent.trim();
    if (!text) return;

    title.dataset.titleReady = 'true';
    title.classList.add('title-reveal');
    title.textContent = '';

    text.split(/\s+/).forEach((word, index, words) => {
      const span = document.createElement('span');
      span.className = 'title-word';
      span.textContent = index === words.length - 1 ? word : `${word} `;
      span.style.transitionDelay = `${index * 38}ms`;
      title.appendChild(span);
    });

    titleObserver.observe(title);
  });
}

function refreshAnimations(scope = document) {
  setupRevealAnimations(scope);
  setupTitleAnimations(scope);
}

function renderHeader() {
  const header = byId('site-header');
  if (!header) return;

  const currentPage = document.body.dataset.page;
  const links = siteContent.pages
    .map(
      (page) => `
        <a href="${page.href}" class="${page.id === currentPage ? 'active' : ''}" ${page.id === currentPage ? 'aria-current="page"' : ''}>
          ${page.label}
        </a>
      `
    )
    .join('');

  header.innerHTML = `
    <a class="brand-lockup" href="index.html" aria-label="Quantora AI home">
      ${logoMarkup()}
    </a>
    <nav class="topnav" aria-label="Primary navigation">
      ${links}
    </nav>
    <a class="button ghost small-hide" href="pricing.html">Schedule Demo</a>
  `;
}

function syncHeaderState() {
  const header = byId('site-header');
  if (!header) return;

  header.classList.toggle('is-scrolled', window.scrollY > 16);
}

function renderFooter() {
  const footer = byId('site-footer');
  if (!footer) return;

  footer.innerHTML = `
    <div class="footer-brand">
      ${logoMarkup()}
      <p>Quantora AI helps modern teams plan, generate, review, and deliver AI-powered creative work.</p>
    </div>
    <div class="footer-links">
      ${siteContent.pages.map((page) => `<a href="${page.href}">${page.label}</a>`).join('')}
    </div>
  `;
}

function renderHomeMetrics() {
  const target = byId('home-metrics');
  if (!target) return;

  target.innerHTML = siteContent.metrics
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

function renderTrustTrack() {
  const target = byId('trust-track');
  if (!target) return;

  const repeated = siteContent.trustLogos.concat(siteContent.trustLogos);
  target.innerHTML = repeated.map((logo) => `<span>${logo}</span>`).join('');
}

function renderPathways() {
  const target = byId('home-pathways');
  if (!target) return;

  target.innerHTML = siteContent.pathways
    .map(
      (item) => `
        <a class="pathway-link reveal-up" href="${item.href}">
          <span class="pathway-index">${item.index}</span>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
          <strong>${item.cta}</strong>
        </a>
      `
    )
    .join('');
}

function renderHomeSpotlights() {
  const target = byId('home-spotlights');
  if (!target) return;

  target.innerHTML = siteContent.homeSpotlights
    .map(
      (item) => `
        <article class="spotlight-card reveal-up">
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderStudioHighlights() {
  const target = byId('studio-highlights');
  if (!target) return;

  target.innerHTML = siteContent.studioHighlights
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
  const target = byId('prompt-console');
  if (!target) return;

  const brief = siteContent.briefCycles[siteState.activeBriefIndex];
  target.innerHTML = `
    <div class="prompt-console reveal-up">
      <div class="prompt-nav" aria-label="Prompt scenarios">
        ${siteContent.briefCycles
          .map(
            (item, index) => `
              <button
                type="button"
                class="prompt-chip ${index === siteState.activeBriefIndex ? 'active' : ''}"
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

function renderWorkflow() {
  const target = byId('workflow-grid');
  if (!target) return;

  target.innerHTML = siteContent.workflowSteps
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

function renderStudioLanes() {
  const target = byId('studio-lanes');
  if (!target) return;

  target.innerHTML = siteContent.studioLanes
    .map(
      (item) => `
        <article class="mini-panel reveal-up">
          <span class="eyebrow soft">Studio Lane</span>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

siteContent.productTabs = [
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
];

siteContent.generatorFeatures = [
  {
    title: 'Shared brand memory',
    copy: 'Generators inherit the same palette, materials, and visual rules so campaigns stay consistent.',
  },
  {
    title: 'Shot planning built in',
    copy: 'Video concepts are not isolated from stills. Scene direction and story arcs carry across formats.',
  },
  {
    title: 'Export-aware workflow',
    copy: 'Outputs are shaped around storefronts, paid social, web, and launch operations instead of generic renders.',
  },
  {
    title: 'Developer and ops layer',
    copy: 'The product story now includes APIs, approvals, and orchestration, which makes it feel more enterprise-ready.',
  },
];

siteContent.useCases = [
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
];

function renderProductTabs() {
  const target = byId('product-tabs');
  if (!target) return;

  const tab = siteContent.productTabs[siteState.activeProductIndex];
  target.innerHTML = `
    <div class="suite-shell" id="generators">
      <div class="tab-list" role="tablist" aria-label="Quantora AI product suite">
        ${siteContent.productTabs
          .map(
            (item, index) => `
              <button
                type="button"
                id="tab-${item.id}"
                role="tab"
                aria-controls="panel-${item.id}"
                aria-selected="${index === siteState.activeProductIndex}"
                class="tab-chip ${index === siteState.activeProductIndex ? 'active' : ''}"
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

function renderGeneratorFeatures() {
  const target = byId('generator-features');
  if (!target) return;

  target.innerHTML = siteContent.generatorFeatures
    .map(
      (item) => `
        <article class="spotlight-card reveal-up">
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderUseCases() {
  const target = byId('usecase-showcase');
  if (!target) return;

  const useCase = siteContent.useCases[siteState.activeUseCaseIndex];
  target.innerHTML = `
    <div class="usecase-shell">
      <div class="usecase-list" role="tablist" aria-label="Quantora AI use cases">
        ${siteContent.useCases
          .map(
            (item, index) => `
              <button
                type="button"
                id="usecase-tab-${item.id}"
                role="tab"
                aria-controls="usecase-panel-${item.id}"
                aria-selected="${index === siteState.activeUseCaseIndex}"
                class="usecase-chip ${index === siteState.activeUseCaseIndex ? 'active' : ''}"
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

siteContent.solutionPoints = [
  {
    title: 'Retail and DTC',
    copy: 'Move from product data to photo packs, teaser clips, and marketplace assets with less production drag.',
  },
  {
    title: 'SaaS launches',
    copy: 'Build release visuals, avatar explainers, and announcement motion from the same launch story.',
  },
  {
    title: 'Agencies',
    copy: 'Pitch more concepts and keep stronger brand separation while still working quickly across clients.',
  },
  {
    title: 'Internal creative teams',
    copy: 'Reduce tool switching and create a more structured path from brief intake to approved deliverables.',
  },
];

siteContent.testimonials = [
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
      'It feels enterprise-ready but still elegant. The multi-page site makes the product much easier to understand.',
    name: 'Nadia Romero',
    role: 'Brand Ops Manager, Meridian Labs',
  },
];

siteContent.pricingTiers = [
  {
    name: 'Starter Studio',
    monthly: '$49',
    yearly: '$490',
    description: 'For solo founders and small teams exploring premium AI visuals.',
    cta: 'Start Starter',
    featured: false,
    note: 'Yearly saves about 2 months',
    features: [
      'AI photo generator access',
      'Basic AI video exports',
      'Five active brand boards',
      'Standard render queue',
    ],
  },
  {
    name: 'Growth Suite',
    monthly: '$149',
    yearly: '$1490',
    description: 'For marketing teams that need stronger output control and collaboration.',
    cta: 'Choose Growth',
    featured: true,
    note: 'Best balance for growing teams',
    features: [
      'Advanced photo and video generators',
      'Avatar studio and launch workflows',
      'Team approvals and comments',
      'Priority rendering and export packs',
    ],
  },
  {
    name: 'Enterprise OS',
    monthly: 'Custom',
    yearly: 'Custom',
    description: 'For brands and agencies running larger creative systems with governance.',
    cta: 'Talk to Sales',
    featured: false,
    note: 'Private rollout options available',
    features: [
      'Private brand engine and rule sets',
      'API access and workflow automations',
      'SSO, audit logs, and private deployment options',
      'Dedicated onboarding and creative strategy',
    ],
  },
];

siteContent.pricingPoints = [
  {
    title: 'Private deployment options',
    copy: 'Support secure rollouts for teams that need custom hosting or stronger internal control.',
  },
  {
    title: 'Brand governance',
    copy: 'Protect approved styles, maintain auditability, and give teams a clearer sign-off process.',
  },
  {
    title: 'Automation support',
    copy: 'Connect renders, approvals, and exports to larger content systems when the workflow matures.',
  },
  {
    title: 'Creative onboarding',
    copy: 'Help teams define prompt structures and rollout patterns so the system lands cleanly.',
  },
];

siteContent.faqs = [
  {
    question: 'Can Quantora AI create both image and video assets?',
    answer:
      'Yes. The platform includes dedicated AI photo and AI video generator lanes, with supporting tools for avatars, brand rules, campaign ops, and automation.',
  },
  {
    question: 'Why does the site now use multiple pages instead of one?',
    answer:
      'Splitting the experience into focused pages makes the site easier to navigate and clearer for product, solution, and pricing storytelling.',
  },
  {
    question: 'Is the site intentionally dark?',
    answer:
      'Yes. The visual system uses a darker workspace with layered gradients, restrained highlights, and high contrast to keep the interface focused and professional.',
  },
  {
    question: 'Can this structure keep growing?',
    answer:
      'Yes. The shared header, footer, data-driven sections, and reusable rendering logic make it straightforward to expand into more pages later.',
  },
];

function renderSolutionPoints() {
  const target = byId('solution-points');
  if (!target) return;

  target.innerHTML = siteContent.solutionPoints
    .map(
      (item) => `
        <article class="mini-panel reveal-up">
          <span class="eyebrow soft">Solution Fit</span>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderTestimonials() {
  const target = byId('testimonial-grid');
  if (!target) return;

  target.innerHTML = siteContent.testimonials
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

function renderBillingToggle() {
  const target = byId('billing-toggle');
  if (!target) return;

  target.innerHTML = `
    <div class="billing-shell">
      <button type="button" class="billing-pill ${siteState.billingMode === 'monthly' ? 'active' : ''}" data-billing-mode="monthly">
        Monthly
      </button>
      <button type="button" class="billing-pill ${siteState.billingMode === 'yearly' ? 'active' : ''}" data-billing-mode="yearly">
        Yearly
      </button>
    </div>
  `;
}

function renderPricing() {
  const target = byId('pricing-grid');
  if (!target) return;

  target.innerHTML = siteContent.pricingTiers
    .map(
      (tier) => `
        <article class="pricing-card reveal-up ${tier.featured ? 'featured' : ''}">
          <div class="pricing-header">
            <div>
              <span class="pricing-name">${tier.name}</span>
              <h3>${siteState.billingMode === 'monthly' ? tier.monthly : tier.yearly}<small>${tier.monthly === 'Custom' ? '' : siteState.billingMode === 'monthly' ? '/mo' : '/yr'}</small></h3>
            </div>
            ${tier.featured ? '<span class="pricing-badge">Most Popular</span>' : ''}
          </div>
          <p class="pricing-copy">${tier.description}</p>
          <p class="pricing-note">${tier.note}</p>
          <a class="button ${tier.featured ? 'primary' : 'ghost'} block" href="mailto:hello@quantoraai.com">${tier.cta}</a>
          <ul class="list-stack">
            ${tier.features.map((feature) => `<li>${feature}</li>`).join('')}
          </ul>
        </article>
      `
    )
    .join('');
}

function renderPricingPoints() {
  const target = byId('pricing-points');
  if (!target) return;

  target.innerHTML = siteContent.pricingPoints
    .map(
      (item) => `
        <article class="spotlight-card reveal-up">
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderFaqs() {
  const target = byId('faq-list');
  if (!target) return;

  target.innerHTML = siteContent.faqs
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

function buildPhotoPrompt() {
  const prompt = byId('photo-prompt')?.value.trim() || '';
  const style = byId('photo-style')?.value || 'luxury';
  const framing = byId('photo-framing')?.value || 'square';
  const enhance = byId('photo-enhance')?.checked;
  const styleLabel =
    byId('photo-style')?.selectedOptions?.[0]?.textContent?.trim() || 'Luxury Product';
  const framingLabel =
    byId('photo-framing')?.selectedOptions?.[0]?.textContent?.trim() || 'Square composition';
  const framingDetails = photoFramingDetails[framing] || photoFramingDetails.square;

  const parts = [photoGeneratorPresets[style], photoFramingPresets[framing], prompt];
  if (enhance) {
    parts.push(
      'photorealistic image, ultra detailed textures, realistic lighting, professional photography, not illustration'
    );
  }

  return {
    rawPrompt: prompt,
    fullPrompt: parts.filter(Boolean).join(', '),
    style,
    framing,
    enhance,
    styleLabel,
    framingLabel,
    aspectRatio: framingDetails.ratio,
  };
}

function setPhotoStatus(message) {
  const status = byId('photo-status');
  if (status) {
    status.textContent = message;
  }
}

function setPhotoBadge(label, tone = 'idle') {
  const badge = byId('photo-badge');
  if (!badge) return;

  badge.textContent = label;
  badge.className = `render-badge tone-${tone}`;
}

function setPhotoLoading(isLoading) {
  const canvas = byId('photo-canvas');
  const button = byId('photo-generate-button');
  if (canvas) {
    canvas.classList.toggle('is-loading', isLoading);
  }
  if (button) {
    button.disabled = isLoading;
    button.textContent = isLoading ? 'Generating...' : 'Generate Photo';
  }
}

function setPhotoPlaceholder(title, copy, tone = 'default') {
  const canvas = byId('photo-canvas');
  if (!canvas) return;

  canvas.innerHTML = `
    <div class="photo-placeholder ${tone}" id="photo-placeholder">
      <span class="placeholder-pill">${
        tone === 'loading' ? 'Live render' : tone === 'error' ? 'Attention' : 'Preview'
      }</span>
      <strong>${escapeHtml(title)}</strong>
      <span>${escapeHtml(copy)}</span>
    </div>
  `;
}

function enablePhotoDownload(url) {
  const download = byId('photo-download');
  if (!download) return;

  download.href = url;
  download.classList.remove('disabled-link');
}

function disablePhotoDownload() {
  const download = byId('photo-download');
  if (!download) return;

  download.removeAttribute('href');
  download.classList.add('disabled-link');
}

function formatPhotoTimestamp(value = new Date()) {
  return value.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createPhotoRequest(details) {
  const submittedAt = new Date();
  const seed = Date.now();

  return {
    ...details,
    seed,
    id: `QNT-${seed.toString(36).slice(-6).toUpperCase()}`,
    submittedLabel: formatPhotoTimestamp(submittedAt),
    submittedAt,
    statusLabel: 'Queued',
    sourceLabel: 'Live browser render',
  };
}

function renderPhotoMeta(request = null) {
  const target = byId('photo-meta-grid');
  if (!target) return;

  const metaItems = request
    ? [
        { label: 'Status', value: request.statusLabel || 'Queued' },
        { label: 'Request', value: request.id },
        { label: 'Preset', value: request.styleLabel },
        { label: 'Frame', value: `${request.aspectRatio} / ${request.framingLabel}` },
      ]
    : [
        { label: 'Status', value: 'Idle' },
        { label: 'Request', value: 'Awaiting brief' },
        { label: 'Preset', value: 'Choose a style' },
        { label: 'Frame', value: 'Select composition' },
      ];

  target.innerHTML = metaItems
    .map(
      (item) => `
        <article class="photo-meta-card">
          <span>${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.value)}</strong>
        </article>
      `
    )
    .join('');
}

function renderPhotoBrief(request = null) {
  const promptTarget = byId('photo-active-prompt');
  const tagsTarget = byId('photo-active-tags');

  if (promptTarget) {
    promptTarget.textContent = request?.rawPrompt || 'No prompt has been submitted yet.';
  }

  if (!tagsTarget) return;

  const tags = request
    ? [
        request.styleLabel,
        request.framingLabel,
        request.enhance ? 'Photoreal boost' : 'Standard realism',
        request.id || 'Draft',
      ]
    : ['Awaiting prompt', 'Choose a style', 'Select framing'];

  tagsTarget.innerHTML = tags
    .map((tag) => `<span class="render-tag">${escapeHtml(tag)}</span>`)
    .join('');
}

function renderPhotoStages(activeIndex = -1, finalState = 'idle') {
  const target = byId('photo-stage-list');
  if (!target) return;

  target.innerHTML = photoRenderStages
    .map((stage, index) => {
      let stateClass = 'is-pending';
      let stateLabel = 'Pending';

      if (finalState === 'complete') {
        stateClass = 'is-complete';
        stateLabel = 'Complete';
      } else if (finalState === 'error') {
        if (index < activeIndex) {
          stateClass = 'is-complete';
          stateLabel = 'Complete';
        } else if (index === activeIndex) {
          stateClass = 'is-error';
          stateLabel = 'Attention';
        }
      } else if (activeIndex >= 0) {
        if (index < activeIndex) {
          stateClass = 'is-complete';
          stateLabel = 'Complete';
        } else if (index === activeIndex) {
          stateClass = 'is-active';
          stateLabel = 'In progress';
        }
      }

      return `
        <article class="render-stage ${stateClass}">
          <div class="render-stage-copy">
            <strong>${escapeHtml(stage.title)}</strong>
            <span>${escapeHtml(stage.detail)}</span>
          </div>
          <small>${stateLabel}</small>
        </article>
      `;
    })
    .join('');
}

function clearPhotoPipelineTimer() {
  if (!photoPipelineTimer) return;

  window.clearInterval(photoPipelineTimer);
  photoPipelineTimer = null;
}

function startPhotoPipeline() {
  clearPhotoPipelineTimer();
  siteState.photoStageIndex = 0;
  renderPhotoStages(siteState.photoStageIndex, 'rendering');

  photoPipelineTimer = window.setInterval(() => {
    siteState.photoStageIndex = Math.min(
      siteState.photoStageIndex + 1,
      photoRenderStages.length - 1
    );
    renderPhotoStages(siteState.photoStageIndex, 'rendering');
  }, 1100);
}

function renderPhotoHistory() {
  const target = byId('photo-history');
  if (!target) return;

  if (!siteState.photoHistory.length) {
    target.innerHTML = `
      <div class="history-empty">
        <strong>No renders yet</strong>
        <span>Your completed images will appear here for quick review.</span>
      </div>
    `;
    return;
  }

  target.innerHTML = siteState.photoHistory
    .map((item, index) => {
      const isActive = item.id === siteState.activePhotoRequestId;
      const promptPreview =
        item.rawPrompt.length > 78 ? `${item.rawPrompt.slice(0, 75).trim()}...` : item.rawPrompt;

      return `
        <button
          type="button"
          class="history-tile ${isActive ? 'active' : ''}"
          data-history-index="${index}"
        >
          <img
            src="${escapeHtml(item.imageUrl)}"
            alt="${escapeHtml(item.rawPrompt)}"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
          <div class="history-copy">
            <span>${escapeHtml(item.styleLabel)}</span>
            <strong>${escapeHtml(promptPreview)}</strong>
            <small>${escapeHtml(item.submittedLabel)}</small>
          </div>
        </button>
      `;
    })
    .join('');
}

function showPhotoFromHistory(index) {
  const entry = siteState.photoHistory[index];
  const canvas = byId('photo-canvas');
  if (!entry || !canvas) return;

  const image = new Image();
  image.className = 'generated-photo';
  image.alt = entry.rawPrompt;
  image.referrerPolicy = 'no-referrer';
  image.src = entry.imageUrl;

  canvas.innerHTML = '';
  canvas.appendChild(image);

  siteState.activePhotoRequestId = entry.id;
  renderPhotoMeta(entry);
  renderPhotoBrief(entry);
  renderPhotoStages(photoRenderStages.length - 1, 'complete');
  renderPhotoHistory();
  enablePhotoDownload(entry.imageUrl);
  setPhotoBadge('Ready', 'success');
  setPhotoStatus(`Showing saved render ${entry.id}`);
}

function generatePhoto() {
  const canvas = byId('photo-canvas');
  if (!canvas) return;

  const request = createPhotoRequest(buildPhotoPrompt());

  if (!request.rawPrompt) {
    setPhotoStatus('Enter a prompt to begin');
    setPhotoBadge('Needs brief', 'idle');
    setPhotoPlaceholder('Prompt needed', 'Describe the photo you want Quantora AI to generate.');
    disablePhotoDownload();
    renderPhotoMeta();
    renderPhotoBrief();
    renderPhotoStages();
    return;
  }

  request.statusLabel = 'Rendering';
  renderPhotoMeta(request);
  renderPhotoBrief(request);

  const imageUrl = `https://gen.pollinations.ai/image/${encodeURIComponent(
    request.fullPrompt
  )}?seed=${request.seed}`;
  const image = new Image();
  image.className = 'generated-photo';
  image.alt = request.rawPrompt;
  image.referrerPolicy = 'no-referrer';

  setPhotoStatus('Rendering live image...');
  setPhotoBadge('Rendering', 'active');
  disablePhotoDownload();
  setPhotoLoading(true);
  setPhotoPlaceholder(
    'Rendering in progress',
    'Quantora AI is preparing the scene, realism pass, and final image for review.',
    'loading'
  );
  startPhotoPipeline();

  image.onload = () => {
    clearPhotoPipelineTimer();
    request.imageUrl = imageUrl;
    request.statusLabel = 'Ready';
    canvas.innerHTML = '';
    canvas.appendChild(image);
    siteState.activePhotoRequestId = request.id;
    siteState.photoHistory = [request, ...siteState.photoHistory.filter((item) => item.id !== request.id)]
      .slice(0, 6);
    renderPhotoMeta(request);
    renderPhotoBrief(request);
    renderPhotoStages(photoRenderStages.length - 1, 'complete');
    renderPhotoHistory();
    setPhotoStatus('Render complete');
    setPhotoBadge('Ready', 'success');
    enablePhotoDownload(imageUrl);
    setPhotoLoading(false);
  };

  image.onerror = () => {
    clearPhotoPipelineTimer();
    renderPhotoStages(Math.max(siteState.photoStageIndex, 0), 'error');
    setPhotoStatus('Generation failed');
    setPhotoBadge('Retry', 'error');
    setPhotoLoading(false);
    setPhotoPlaceholder(
      'Image could not load',
      'The live generator did not return an image. Try again with a shorter or clearer prompt.',
      'error'
    );
  };

  image.src = imageUrl;
}

function initPhotoGenerator() {
  const form = byId('photo-generator-form');
  if (!form || form.dataset.bound) return;

  form.dataset.bound = 'true';

  const sampleButton = byId('photo-sample-button');
  const promptInput = byId('photo-prompt');
  const styleInput = byId('photo-style');
  const framingInput = byId('photo-framing');
  const enhanceInput = byId('photo-enhance');

  const syncDraftPreview = () => {
    const draft = buildPhotoPrompt();
    if (!draft.rawPrompt) return;

    renderPhotoBrief({
      ...draft,
      id: 'Draft',
    });
  };

  renderPhotoMeta();
  renderPhotoBrief();
  renderPhotoStages();
  renderPhotoHistory();
  setPhotoBadge('Idle');

  if (sampleButton && promptInput) {
    sampleButton.addEventListener('click', () => {
      promptInput.value = samplePhotoPrompt;
      promptInput.focus();
      syncDraftPreview();
      setPhotoStatus('Sample prompt loaded');
    });
  }

  promptInput?.addEventListener('input', syncDraftPreview);
  styleInput?.addEventListener('change', syncDraftPreview);
  framingInput?.addEventListener('change', syncDraftPreview);
  enhanceInput?.addEventListener('change', syncDraftPreview);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    generatePhoto();
  });
}

function bindEvents() {
  document.body.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (link && shouldUsePageTransition(link, event)) {
      event.preventDefault();
      startPageTransition(link.getAttribute('href'));
      return;
    }

    const briefButton = event.target.closest('[data-brief-index]');
    if (briefButton) {
      siteState.activeBriefIndex = Number(briefButton.dataset.briefIndex);
      renderPromptConsole();
      refreshAnimations();
      return;
    }

    const productButton = event.target.closest('[data-product-index]');
    if (productButton) {
      siteState.activeProductIndex = Number(productButton.dataset.productIndex);
      renderProductTabs();
      refreshAnimations();
      return;
    }

    const useCaseButton = event.target.closest('[data-usecase-index]');
    if (useCaseButton) {
      siteState.activeUseCaseIndex = Number(useCaseButton.dataset.usecaseIndex);
      renderUseCases();
      refreshAnimations();
      return;
    }

    const historyButton = event.target.closest('[data-history-index]');
    if (historyButton) {
      showPhotoFromHistory(Number(historyButton.dataset.historyIndex));
      return;
    }

    const billingButton = event.target.closest('[data-billing-mode]');
    if (billingButton) {
      siteState.billingMode = billingButton.dataset.billingMode;
      renderBillingToggle();
      renderPricing();
      refreshAnimations();
    }
  });
}

function startPromptRotation() {
  if (!byId('prompt-console')) return;

  window.setInterval(() => {
    siteState.activeBriefIndex = (siteState.activeBriefIndex + 1) % siteContent.briefCycles.length;
    renderPromptConsole();
    refreshAnimations();
  }, 4200);
}

function init() {
  injectExperienceChrome();
  renderHeader();
  syncHeaderState();
  renderFooter();
  renderHomeMetrics();
  renderTrustTrack();
  renderPathways();
  renderHomeSpotlights();
  renderStudioHighlights();
  renderPromptConsole();
  renderWorkflow();
  renderStudioLanes();
  renderProductTabs();
  renderGeneratorFeatures();
  renderUseCases();
  renderSolutionPoints();
  renderTestimonials();
  renderBillingToggle();
  renderPricing();
  renderPricingPoints();
  renderFaqs();
  initPhotoGenerator();
  refreshAnimations();
  bindEvents();
  window.addEventListener('scroll', syncHeaderState, { passive: true });
  startPromptRotation();
}

document.addEventListener('DOMContentLoaded', init);
