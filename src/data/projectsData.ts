import adsDetailingImg from '../assets/ads.png';
import aiAgentsImg from '../assets/ai-agents.png';
import atlasContactsImg from '../assets/atlas.png';
import canadaNumberImg from '../assets/canada-number.png';
import helpdeskImg from '../assets/helpdesk.png';
import equityCalcImg from '../assets/p4.png';
import yamunaHolidaysImg from '../assets/yamuna.png';
import { Project, ProjectFilterOption } from '../types/project';

export const PROJECT_FILTERS: ProjectFilterOption[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'saas-products', label: 'SaaS / Products' },
  { id: 'ai-projects', label: 'AI Projects' },
  { id: 'client-projects', label: 'Client Projects' },
];

export const PROJECTS: Project[] = [
  {
    slug: 'helpdesk',
    title: 'Helpdesk – Support Ticket Management System',
    subtitle: 'Full-Stack Role-Based Triage, Analytics & Notification Platform',
    category: 'Full-Stack Web Application',
    filterCategory: 'saas-products',
    shortDescription:
      'Production-oriented support ticket platform featuring role-based access control, JWT authentication with server-side token revocation, URL-synchronized tables, optimistic updates, and Recharts analytics.',
    overview: {
      what: 'A full-stack support ticket management workspace designed for tracking, triaging, and resolving customer support issues across dedicated User and Admin views.',
      problem:
        'Support teams and end users need structured ticket workflows where filterable views remain shareable, UI mutations feel immediate, and session security is enforced on the server.',
      audience:
        'Support administrators managing triage queues and operational metrics, as well as end users submitting and monitoring support requests.',
      contribution:
        'Architected and built both the Next.js and TypeScript frontend and the Node.js/Express/MongoDB backend—including RBAC, server-side token revocation, optimistic query caching, Recharts dashboards, event-driven activity logging, and automated API tests.',
    },
    thumbnail: helpdeskImg,
    thumbnailAlt:
      'Helpdesk Admin Dashboard displaying ticket metrics, Tickets by Status donut chart, and Tickets by Priority bar chart',
    screenshots: [
      {
        src: helpdeskImg,
        alt: 'Helpdesk Admin Dashboard displaying ticket metrics, status distribution donut chart, and priority bar chart',
        caption:
          'Admin Overview dashboard with real-time ticket totals, Recharts status and priority visualizations, and triage queue table.',
      },
    ],
    technologies: {
      frontend: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'TanStack React Query',
        'Recharts',
      ],
      backend: ['Node.js', 'Express.js', 'EventEmitter'],
      database: ['MongoDB'],
      authSecurity: [
        'JWT Authentication',
        'Server-Side Token Revocation',
        'Role-Based Access Control',
        'Joi Schema Validation',
        'Rate Limiting & Security Middleware',
      ],
      testing: ['Jest', 'Supertest'],
    },
    cardTags: [
      'Next.js',
      'TypeScript',
      'TanStack React Query',
      'Node.js',
      'MongoDB',
      'JWT',
    ],
    features: [
      {
        title: 'Role-Based Access Control (User & Admin)',
        description:
          'Separates customer ticket submission views from global administrative triage queues and analytics dashboards.',
      },
      {
        title: 'JWT Auth & Server-Side Token Revocation',
        description:
          'Issues signed JWT sessions backed by server-side revocation checks so logged-out or invalidated tokens cannot be reused.',
      },
      {
        title: 'URL-Synchronized Search, Filtering & Pagination',
        description:
          'Persists search terms, status/priority filters, sorting, and pagination state in URL query parameters for shareable, reload-safe views.',
      },
      {
        title: 'Optimistic UI Updates',
        description:
          'Uses TanStack React Query optimistic cache mutations to reflect ticket status and priority changes immediately while reconciling with the API.',
      },
      {
        title: 'Recharts Operational Analytics',
        description:
          'Visualizes ticket distribution across workflow statuses (donut chart) and urgency levels (bar chart) alongside summary KPI cards.',
      },
      {
        title: 'Event-Driven Activity Logs & Notifications',
        description:
          'Emits domain events on ticket updates to record structured audit trails and deliver user/admin notifications alongside dark and light themes.',
      },
    ],
    technicalDetails: {
      summary:
        'Decoupled Next.js + TypeScript client communicating with a layered Express.js REST API backed by MongoDB, Joi request validation, and Jest/Supertest integration tests.',
      highlights: [
        'Synchronized client table query state directly with Next.js URL parameters so browser back/forward navigation and deep links remain consistent.',
        'Configured TanStack React Query mutations with optimistic updates and rollback handlers on request failure.',
        'Applied Node.js EventEmitter hooks in the service layer to decouple core ticket mutations from activity logging and notification dispatch.',
        'Hardened Express routes using Joi payload validation, rate limiting, security middleware, and server-verified JWT revocation.',
      ],
    },
    challenges: [
      {
        challenge:
          'Keeping UI responsiveness fast during frequent triage status transitions without letting cached tables drift out of sync with the server.',
        solution:
          'Implemented TanStack React Query optimistic updates paired with deterministic query invalidation and rollback on error, keeping table rows and dashboard charts consistent.',
      },
      {
        challenge:
          'Stateless JWTs normally remain valid until expiration even after a user signs out or permissions change.',
        solution:
          'Added server-side token revocation checks inside the authentication middleware so revoked tokens are rejected immediately.',
      },
    ],
    liveUrl: 'https://support-ticket-management-system-hazel.vercel.app',
    featured: true,
    displayOrder: 1,
    seo: {
      title: 'Helpdesk – Support Ticket Management System | Vishal Saini',
      description:
        'Full-stack support ticket platform built with Next.js, TypeScript, TanStack React Query, Node.js, Express, MongoDB, JWT revocation, and Recharts.',
    },
  },
  {
    slug: 'ai-agents-arena',
    title: 'AI Agents Arena',
    subtitle: 'AI Agent Cost Modeling & Architecture Planning Hub',
    category: 'AI Project / Web Application',
    filterCategory: 'ai-projects',
    shortDescription:
      'Browser-first AI Agent Cost Calculator and technical planning hub that models multi-step LLM spend across 27 verified models—accounting for growing context, prompt caching, retries, and external APIs.',
    overview: {
      what: 'An interactive web product and technical resource hub centered on an AI Agent Cost Calculator, framework comparison matrix, and token economics methodology guides.',
      problem:
        'Flat per-token LLM pricing calculators underestimate real agent spend because multi-step tool loops accumulate prompt context on every turn, trigger retries, and incur external API fees.',
      audience:
        'Developers, technical founders, and AI product teams budgeting and selecting orchestration frameworks before deploying autonomous agents.',
      contribution:
        'Independently designed, engineered, and launched the interactive cost-modeling interface, preset workflow profiles, framework comparison matrix, and methodology documentation.',
    },
    thumbnail: aiAgentsImg,
    thumbnailAlt:
      'AI Agents Arena interactive AI Agent Cost Calculator showing cost per attempt, daily budget, and workflow presets',
    screenshots: [
      {
        src: aiAgentsImg,
        alt: 'AI Agents Arena interactive AI Agent Cost Calculator interface in dark theme',
        caption:
          'Interactive AI Agent Cost Calculator displaying workflow presets, P50 attempt metrics, peak context sizing, and daily/monthly/annual spend projections.',
      },
    ],
    technologies: {
      frontend: ['Responsive Web UI', 'Interactive Client-Side State', 'Dark / Light Theme'],
      toolsLibraries: [
        'Client-Side Cost Modeling Engine',
        'Preset Workflow Configurations',
        'Framework Decision Matrix',
      ],
    },
    cardTags: [
      'AI Cost Modeling',
      '27 Verified Models',
      'Framework Matrix',
      'Browser-First',
    ],
    features: [
      {
        title: 'Multi-Step Agent Cost Calculator',
        description:
          'Models system prompt tokens, tool definition overhead, growing context per step, prompt caching savings, retry rates, task success probability, and external API fees.',
      },
      {
        title: 'Workflow Presets & Budget Projections',
        description:
          'Provides ready-to-run presets (General Workflow, Customer Support, Deep Research, Coding Agent) outputting P50/P90 attempt costs alongside daily, monthly, and annual budgets.',
      },
      {
        title: 'Context Window Fit & Model Routing',
        description:
          'Calculates peak context consumption across multi-step runs and identifies the lowest-cost models whose context windows fit the workload.',
      },
      {
        title: 'Framework Decision Matrix & Guides',
        description:
          'Compares 8 agent orchestration frameworks with explicit engineering rules alongside technical methodology pages, running 100% in the browser with no data stored.',
      },
    ],
    technicalDetails: {
      summary:
        'Zero-backend, privacy-first browser application performing real-time deterministic cost calculations across verified model pricing tables.',
      highlights: [
        'All token accumulation, caching, and P50/P90 variance math executes locally in the browser with zero inputs transmitted or persisted.',
        'Preset state bindings update form parameters and derived budget projections instantaneously across 27 model profiles.',
        'Includes explicit methodology transparency links and light/dark theme switching.',
      ],
    },
    liveUrl: 'https://aiagentsarena.com/',
    featured: true,
    displayOrder: 2,
    seo: {
      title: 'AI Agents Arena — AI Agent Cost Calculator | Vishal Saini',
      description:
        'Browser-first AI Agent Cost Calculator and framework decision hub modeling multi-step LLM agent spend across 27 verified models.',
    },
  },
  {
    slug: 'alpha-assessment',
    title: 'Atlas Contacts — Relationship & Pipeline Workspace',
    subtitle: 'Notion-Inspired Contact Relationship & Pipeline Management',
    category: 'Frontend Application',
    filterCategory: 'saas-products',
    shortDescription:
      'Notion-inspired B2B contact relationship and pipeline management workspace featuring synchronized Table and Kanban Board views, HTML5 drag-and-drop, and an inspector drawer with unsaved-changes protection.',
    overview: {
      what: 'A high-density frontend workspace (Atlas Contacts) built with React, TypeScript, Tailwind CSS, and Framer Motion to manage B2B contacts across Table and Board projections.',
      problem:
        'Multi-view workspace tools frequently suffer from state drift between table rows and Kanban cards, bloated inline editing, or accidental loss of unsaved form edits.',
      audience:
        'Modern B2B teams and frontend engineering evaluators looking for structured state synchronization, accessible keyboard navigation, and disciplined UI polish.',
      contribution:
        'Built the complete frontend architecture including the single-source-of-truth useContacts hook, sortable Table view, drag-and-drop Kanban Board, inspector drawer with draft isolation, and confirmation modal.',
    },
    thumbnail: atlasContactsImg,
    thumbnailAlt:
      'Atlas Contacts workspace showing Table view with sortable columns, stage badges, search, and Reset Demo Data',
    screenshots: [
      {
        src: atlasContactsImg,
        alt: 'Atlas Contacts Table view displaying contacts with Name, Company, Email, Role, Owner, Labels, and Stage columns',
        caption:
          'Atlas Contacts Table view with sortable columns, stage filter dropdown, contact search, and one-click Reset Demo Data.',
      },
    ],
    technologies: {
      frontend: ['React', 'TypeScript', 'Tailwind CSS'],
      toolsLibraries: ['Vite', 'Framer Motion', 'Lucide React', 'HTML5 Drag & Drop'],
    },
    cardTags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    features: [
      {
        title: 'Synchronized Table & Board Views',
        description:
          'Both views read from a single React state hook (useContacts) so stage changes, search queries, and edits propagate immediately without duplication.',
      },
      {
        title: 'Sortable Data Grid & Kanban Drag-and-Drop',
        description:
          'Supports multi-column sorting (Name, Company, Role, Owner, Stage) in Table view and HTML5 drag-and-drop stage transitions with Framer Motion layout animations in Board view.',
      },
      {
        title: 'Draft-Isolated Inspector Drawer & Guard Dialog',
        description:
          'Isolates Stage and Notes edits inside local draft state with dirty tracking; closing via Escape, backdrop, or close button triggers an accessible Unsaved Changes confirmation modal.',
      },
      {
        title: 'Designed Empty States & Keyboard Accessibility',
        description:
          'Renders intentional empty-column UI, graceful em-dash/Not provided fallbacks for missing fields, focus restoration to trigger elements, and one-click Demo Data Reset.',
      },
    ],
    technicalDetails: {
      summary:
        'Strict TypeScript + React architecture organized around a single derived-state custom hook (useContacts) with immutable updates and zero backend dependency.',
      highlights: [
        'Derived selectors via useMemo compute stage groupings and counts dynamically whenever the underlying contacts array changes.',
        'Preserves active search query, stage filter, and selected contact context seamlessly when toggling between Table and Board projections.',
        'Full keyboard interaction support: Enter/Space opens rows or cards, Escape triggers unsaved-change guards, and focus returns to the invoking trigger on close.',
      ],
    },
    challenges: [
      {
        challenge:
          'Keeping Table and Kanban Board views strictly synchronized while allowing users to edit notes and stages safely in a side drawer.',
        solution:
          'Centralized canonical records in useContacts while isolating pending edits in drawer-local draft state until Save is confirmed, intercepting accidental closes with UnsavedChangesDialog.',
      },
      {
        challenge:
          'Providing smooth card gliding transitions between Kanban columns without pulling in heavy third-party drag-and-drop libraries.',
        solution:
          'Combined native HTML5 drag-and-drop handlers and visual drop indicators with Framer Motion layout animations.',
      },
    ],
    liveUrl: 'https://alpha-assesment.vercel.app/',
    featured: false,
    displayOrder: 4,
    seo: {
      title: 'Atlas Contacts — Relationship & Pipeline Workspace | Vishal Saini',
      description:
        'Notion-inspired B2B contact & pipeline workspace built with React, strict TypeScript, Tailwind CSS, Vite, and Framer Motion.',
    },
  },
  {
    slug: 'share-incentive-calculator',
    title: 'Share Incentive Plan Calculator',
    subtitle: 'EquityCalc Hub — Equity Compensation & Tax Projection Tool',
    category: 'Web Application / Financial Utility',
    filterCategory: 'saas-products',
    shortDescription:
      'Interactive equity compensation and UK SIP tax calculator estimating pre-tax value, Income Tax and NI savings, and net after-tax outcomes with vesting projections and PDF export.',
    overview: {
      what: 'An interactive financial utility ("EquityCalc Hub") enabling employees to model pre-tax and net after-tax equity compensation across RSUs, Stock Options, ESOPs, and UK Share Incentive Plans (SIP).',
      problem:
        'Equity grant breakdowns involve complex interactions between share price growth, tax bands, National Insurance savings, and 3-year vs. 5-year holding periods that are difficult to evaluate in spreadsheets.',
      audience:
        'Employees evaluating job offers, UK SIP participants checking partnership, free, and matching share tax rules, and equity holders modeling vesting scenarios.',
      contribution:
        'Built the interactive equity modeling form, multi-currency calculation logic, Conservative/Moderate/Aggressive growth projection charts, year-by-year breakdowns, and PDF export.',
    },
    thumbnail: equityCalcImg,
    thumbnailAlt:
      'Share Incentive Plan Calculator displaying equity inputs, summary valuation cards, and pre-tax vs net after-tax growth projection bar chart',
    screenshots: [
      {
        src: equityCalcImg,
        alt: 'Share Incentive Plan Calculator interface showing RSU valuation cards and Conservative/Moderate/Aggressive projection chart',
        caption:
          'Real-time summary metrics (Before Tax, Estimated Tax, After Tax) paired with comparative growth projection charts.',
      },
    ],
    technologies: {
      frontend: ['Responsive Web UI', 'Interactive Data Visualization', 'Dark / Light Theme'],
      toolsLibraries: [
        'Multi-Currency Tax & Vesting Engine',
        'Scenario Modeling Charts',
        'Client-Side PDF Export',
      ],
    },
    cardTags: [
      'Equity & SIP Tax',
      'Scenario Charts',
      'Multi-Currency',
      'PDF Export',
    ],
    features: [
      {
        title: 'Multi-Plan & UK SIP Rule Coverage',
        description:
          'Models RSUs, Stock Options, ESOPs, and UK SIP shares including partnership, free, and matching shares alongside 3-year vs. 5-year holding rules.',
      },
      {
        title: 'Real-Time Tax & Take-Home Breakdown',
        description:
          'Displays instant summary cards for Total Value Before Tax, Estimated Tax, Income Tax/NI savings, and Final Value After Tax across selectable currencies.',
      },
      {
        title: 'Conservative, Moderate & Aggressive Scenarios',
        description:
          'Compares pre-tax value against net after-tax outcomes visually across selectable market growth assumptions and year-by-year vesting schedules.',
      },
      {
        title: 'Zero Sign-Up & PDF Export',
        description:
          'Runs completely free without registration, offering one-click PDF export and dark/light theme support.',
      },
    ],
    technicalDetails: {
      summary:
        'Client-side financial modeling interface pairing reactive form inputs with real-time scenario charts and downloadable PDF summaries.',
      highlights: [
        'Instant recalculation across equity types, share prices, grant counts, currencies, and holding durations with no page reloads.',
        'Side-by-side scenario comparison switching cleanly between Conservative, Moderate, and Aggressive growth curves.',
        'Accessible card hierarchy highlighting net after-tax take-home outcomes prominently.',
      ],
    },
    liveUrl: 'https://shareincentivecalculator.com/',
    featured: true,
    displayOrder: 3,
    seo: {
      title: 'Share Incentive Plan Calculator | Vishal Saini',
      description:
        'Interactive equity compensation and UK SIP tax calculator with scenario charts, year-by-year vesting projections, and PDF export.',
    },
  },
  {
    slug: 'random-canada-number-generator',
    title: 'Random Canada Number Generator',
    subtitle: 'RCGen — Browser-Based +1 Canadian Phone Sample Utility',
    category: 'Utility Web Application',
    filterCategory: 'saas-products',
    shortDescription:
      'Focused client-side QA and design utility for generating format-valid +1 Canadian phone numbers filtered by province, city, or area code with Safe 555 test mode and CSV/JSON export.',
    overview: {
      what: 'RCGen is a browser-based utility generating format-valid Canadian (+1) sample phone numbers using real Canadian area codes, paired with an Area Codes directory and reference guides.',
      problem:
        'QA engineers, developers, and UI designers regularly need realistic Canadian phone samples for staging databases, form validation, and mockups without risking calls to real people.',
      audience:
        'QA testers, frontend/backend developers, product designers, and educators working with North American (+1) phone inputs.',
      contribution:
        'Designed and implemented the interactive generator controls, province/city and area-code filters, 6 format templates, Safe Test Mode safeguards, and CSV/JSON export.',
    },
    thumbnail: canadaNumberImg,
    thumbnailAlt:
      'Random Canada Number Generator interface showing province, area code, format, quantity selectors, and Safe test numbers toggle',
    screenshots: [
      {
        src: canadaNumberImg,
        alt: 'RCGen Random Canada Number Generator main controls with province, area code, format, and Safe 555 toggle',
        caption:
          'Generator controls with Province/City filtering, 6 display formats, batch count selection, and Safe 555-01XX mode.',
      },
    ],
    technologies: {
      frontend: ['Responsive Web UI', 'Client-Side Number Generation'],
      toolsLibraries: [
        'Canadian Area Code Dataset',
        '6 Output Formatters',
        'CSV & JSON Export',
      ],
    },
    cardTags: ['QA Utility', '6 Output Formats', 'CSV & JSON Export', 'Safe 555 Mode'],
    features: [
      {
        title: 'Province, City & Area Code Filtering',
        description:
          'Constrains generated +1 numbers to specific Canadian provinces, cities, or individual area codes.',
      },
      {
        title: 'Safe Test Numbers Mode (555-01XX)',
        description:
          'Defaults to the reserved fictional 555-0100 through 555-0199 exchange range so test data can never reach real subscribers.',
      },
      {
        title: '6 Selectable Formats & Batch Output',
        description:
          'Generates single numbers or batches in 6 standard display formats (such as +1 (416) 555-0123) ready for validation testing.',
      },
      {
        title: 'Copy, CSV/JSON Export & Area Code Directory',
        description:
          'Provides one-click copy and CSV or JSON downloads alongside dedicated Area Codes and Guides pages, running 100% locally in the browser.',
      },
    ],
    technicalDetails: {
      summary:
        'Lightweight, zero-storage browser utility combining a structured Canadian numbering-plan dataset with instant client-side formatting and file export.',
      highlights: [
        'Executes entirely client-side with zero sign-up or backend data storage.',
        'Supports instant CSV and JSON serialization for seeding test fixtures and staging environments.',
        'Includes clear safety guardrails explaining fictional 555-01XX allocation vs. realistic digit generation.',
      ],
    },
    liveUrl: 'https://randomcanadanumber.com/',
    featured: false,
    displayOrder: 5,
    seo: {
      title: 'Random Canada Number Generator (RCGen) | Vishal Saini',
      description:
        'Client-side Canadian (+1) phone number sample generator with province/area code filtering, 6 formats, Safe 555 mode, and CSV/JSON export.',
    },
  },
  {
    slug: 'ads-detailing-studio',
    title: 'ADS Detailing Studio',
    subtitle: 'Commercial Business Website for Automotive Detailing Studio',
    category: 'Freelance Client Project',
    filterCategory: 'client-projects',
    shortDescription:
      'Production client website built for a Lucknow automotive detailing studio featuring service catalogs, ceramic coating & PPF offerings, gallery, FAQs, and appointment booking flows.',
    overview: {
      what: 'A responsive commercial storefront and service showcase built for ADS Detailing Studio in Gomti Nagar, Lucknow.',
      problem:
        'The studio needed an authoritative online presence where local car and bike owners could compare detailing packages, explore protection services, and book appointments quickly.',
      audience:
        'Vehicle owners in Lucknow researching ceramic coatings, paint protection film (PPF), paint correction, and studio detailing appointments.',
      contribution:
        'Designed and delivered the complete client-facing website—organizing multi-page service navigation, package presentation, studio trust indicators, and direct booking touchpoints.',
    },
    thumbnail: adsDetailingImg,
    thumbnailAlt:
      'ADS Detailing Studio homepage featuring hero headline, vehicle gallery collage, customer rating highlights, and Book Appointment CTA',
    screenshots: [
      {
        src: adsDetailingImg,
        alt: 'ADS Detailing Studio website hero section with booking CTAs and floating WhatsApp and phone actions',
        caption:
          'Production storefront highlighting studio services, appointment booking CTA, and mobile-friendly contact actions.',
      },
    ],
    technologies: {
      frontend: ['Responsive Web UI', 'Multi-Section Navigation'],
      toolsLibraries: ['Vite', 'Appointment & Inquiry CTAs', 'WhatsApp & Call Integration'],
    },
    cardTags: ['Client Delivery', 'Vite', 'Service Catalog', 'Booking Flows'],
    features: [
      {
        title: 'Multi-Section Business Architecture',
        description:
          'Covers Home, About, Services, Gallery, Blog, FAQ, and Contact routes for complete customer discovery.',
      },
      {
        title: 'Structured Detailing & Coating Catalog',
        description:
          'Presents interior/exterior detailing, paint correction, 10H/Graphene/Borophene ceramic coatings, PPF, window tinting, and bike detailing packages.',
      },
      {
        title: 'Conversion-Focused Booking Touchpoints',
        description:
          'Pairs prominent Book Appointment and View Services CTAs with persistent floating WhatsApp and direct phone call buttons.',
      },
      {
        title: 'Local Studio Trust Indicators',
        description:
          'Showcases studio customer ratings, completed vehicle counts, gallery work, and Gomti Nagar contact details.',
      },
    ],
    technicalDetails: {
      summary:
        'Vite-bundled client website engineered for fast asset delivery, responsive mobile usability, and frictionless lead capture.',
      highlights: [
        'Structured navigation hierarchy balancing visual showcase sections with fast access to service pricing and FAQs.',
        'Responsive layouts tuned across mobile, tablet, and desktop screens with persistent direct-contact actions.',
      ],
    },
    liveUrl: 'https://adsdetailingstudio.com/',
    featured: false,
    displayOrder: 6,
    seo: {
      title: 'ADS Detailing Studio — Client Website | Vishal Saini',
      description:
        'Production automotive detailing business website featuring service catalogs, ceramic coating packages, gallery, FAQs, and appointment booking.',
    },
  },
  {
    slug: 'yamuna-holidays',
    title: 'Yamuna Holidays',
    subtitle: 'Char Dham Yatra & Himalayan Travel Website',
    category: 'Freelance Client Project',
    filterCategory: 'client-projects',
    shortDescription:
      'Production travel and pilgrimage website delivered for a Uttarakhand tour operator featuring Char Dham Yatra circuits, Himalayan treks, destination guides, and direct traveler inquiry channels.',
    overview: {
      what: 'A commercial travel and tourism website built for Yamuna Holidays, a Uttarakhand tour operator specializing in Char Dham Yatra pilgrimages and Himalayan trekking packages.',
      problem:
        'Pilgrims and travelers planning multi-stop mountain itineraries need clear package breakdowns, regional guidance, and immediate access to travel coordinators.',
      audience:
        'Families, pilgrimage groups, and trekkers planning trips across Yamunotri, Gangotri, Kedarnath, Badrinath, and Uttarakhand trails.',
      contribution:
        'Built and delivered the responsive client website organizing pilgrimage circuits, trekking packages, destination storytelling, FAQs, and multi-channel inquiry workflows.',
    },
    thumbnail: yamunaHolidaysImg,
    thumbnailAlt:
      'Yamuna Holidays hero section showcasing Char Dham Yatra mountains, Explore Packages CTA, and Talk to an Expert button',
    screenshots: [
      {
        src: yamunaHolidaysImg,
        alt: 'Yamuna Holidays website hero featuring Char Dham Yatra destinations and inquiry actions',
        caption:
          'Editorial hero section highlighting Yamunotri, Gangotri, Kedarnath, and Badrinath pilgrimage packages with direct phone and WhatsApp support.',
      },
    ],
    technologies: {
      frontend: ['Responsive Web UI', 'Editorial Travel Layout'],
      toolsLibraries: ['Vite', 'Package Discovery Views', 'WhatsApp & Email Inquiry Links'],
    },
    cardTags: ['Client Delivery', 'Vite', 'Travel & Tourism', 'Itinerary UI'],
    features: [
      {
        title: 'Complete Travel Site Structure',
        description:
          'Organizes About, Destinations, Experiences, Packages, Blog, Gallery, FAQs, and Contact into an intuitive browsing flow.',
      },
      {
        title: 'Char Dham & Himalayan Trek Coverage',
        description:
          'Highlights Yamunotri, Gangotri, Kedarnath, and Badrinath pilgrimage circuits alongside treks such as Valley of Flowers and Gulabi Kantha.',
      },
      {
        title: 'Direct Traveler Consultation CTAs',
        description:
          'Pairs Explore Packages and Talk to an Expert actions with direct phone, email, and floating WhatsApp support triggers.',
      },
      {
        title: 'Regional Storytelling & Guidance',
        description:
          'Presents Garhwali and Kumaoni hospitality details alongside practical trip FAQs for first-time pilgrims.',
      },
    ],
    technicalDetails: {
      summary:
        'Vite-powered responsive tourism storefront designed for visual clarity across itinerary discovery and instant traveler inquiries.',
      highlights: [
        'Clean section rhythm pairing full-bleed Himalayan imagery with readable typography and high-contrast action buttons.',
        'Consistent multi-channel contact hooks ensuring mobile visitors can reach trip specialists in one tap.',
      ],
    },
    liveUrl: 'https://yamunaholidays.com/',
    featured: false,
    displayOrder: 7,
    seo: {
      title: 'Yamuna Holidays — Client Travel Website | Vishal Saini',
      description:
        'Production travel and pilgrimage website for Char Dham Yatra packages and Himalayan treks, built with Vite and responsive UI.',
    },
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);
