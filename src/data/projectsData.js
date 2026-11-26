import aiAgentsImg from '../assets/ai-agents.png';
import canadaNumberImg from '../assets/canada-number.png';
import equityCalcImg from '../assets/p4.png';
import helpdeskImg from '../assets/helpdesk.png';
import adsDetailingImg from '../assets/ads.png';
import yamunaHolidaysImg from '../assets/yamuna.png';

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'tools', label: 'Tools & Web Products' },
  { id: 'personal', label: 'Personal Projects' },
  { id: 'client', label: 'Client Work' },
];

export const PROJECTS = [
  {
    id: 'ai-agents-arena',
    title: 'AI Agents Arena',
    subtitle: 'AI Agent Cost Modeling & Architecture Hub',
    category: 'tools',
    categoryLabel: 'Tools & Web Products',
    badge: 'AI Tools / Web Product',
    liveUrl: 'https://aiagentsarena.com/',
    image: aiAgentsImg,
    imageAlt: 'AI Agents Arena interactive AI Agent Cost Calculator interface',
    shortDescription:
      'Browser-first cost calculator and technical planning hub for modeling multi-step LLM agent spend, context growth, retries, and framework choices before deployment.',
    overview:
      'AI Agents Arena is an independent technical resource and interactive planning hub built to help developers, founders, and operations teams size, cost-model, and architect autonomous AI agents for production.',
    purpose:
      'Multi-step AI agents accumulate context across tool calls, retries, prompt caching, and external API calls, making flat per-token pricing estimates unreliable before launch.',
    contribution:
      'Independently designed, engineered, and launched the web product, interactive client-side cost calculator, preset agent workflows, and technical methodology guides.',
    features: [
      'Browser-first AI Agent Cost Calculator modeling multi-step tool loops, growing context per step, prompt caching, retries, task success rates, and external API costs.',
      'Ready-to-use workflow presets (General Workflow, Customer Support, Deep Research, Coding Agent) with P50/P90 attempt costs and daily/monthly/annual budget projections.',
      'Framework Decision Matrix comparing 8 agent orchestration frameworks using explicit engineering rules.',
      'Primary-sourced technical guides and methodology pages covering token economics, context window limits, and cost-reduction patterns.',
      'Runs 100% in the browser with zero inputs stored or sent, plus light/dark theme switching.',
    ],
    techStack: [],
    focusTags: ['Cost Modeling', 'Browser-First Tool', 'LLM Economics'],
  },
  {
    id: 'random-canada-number',
    title: 'Random Canada Number Generator',
    subtitle: 'RCGen — Canadian Phone Number Sample Utility',
    category: 'tools',
    categoryLabel: 'Tools & Web Products',
    badge: 'Utility Tool / Web Product',
    liveUrl: 'https://randomcanadanumber.com/',
    image: canadaNumberImg,
    imageAlt: 'Random Canada Number Generator interactive generator interface',
    shortDescription:
      'Client-side utility for generating format-valid +1 Canadian phone number samples filtered by province, city, or area code for QA, staging, and UI design.',
    overview:
      'RCGen (Random Canada Number Generator) is an independent web utility that creates format-valid Canadian (+1) phone number samples using real Canadian area codes directly in the browser.',
    purpose:
      'Developers, QA testers, and designers need realistic, properly formatted Canadian phone numbers for staging environments, form validation testing, mockups, and educational demos without relying on real user data.',
    contribution:
      'Designed and built the interactive number generator, province/area-code filtering controls, format selector, Safe Test Mode safeguards, and area-code reference guides.',
    features: [
      'Filter generation by Canadian province or city and real Canadian area codes.',
      'Selectable display formats (such as +1 (416) 555-0123) and batch quantity generation.',
      'Safe test numbers mode (555-0100 to 555-0199 reserved fictional range) to prevent reaching real phone lines.',
      'One-click copy or download of generated sample lists for staging, QA, design, and education.',
      'Dedicated Area Codes directory and documentation running completely in the browser with no data stored.',
    ],
    techStack: [],
    focusTags: ['QA & Testing Tool', 'Client-Side Utility', 'Format Validation'],
  },
  {
    id: 'helpdesk-ticket-system',
    title: 'Helpdesk – Support Ticket Management System',
    subtitle: 'Full-Stack Role-Based Triage & Analytics Platform',
    category: 'personal',
    categoryLabel: 'Personal Projects',
    badge: 'Full-Stack Development',
    liveUrl: 'https://support-ticket-management-system-hazel.vercel.app',
    image: helpdeskImg,
    imageAlt: 'Helpdesk Admin Dashboard showing ticket metrics, status donut chart, and priority bar chart',
    shortDescription:
      'Full-stack support ticket platform combining URL-synced tables, optimistic TanStack React Query updates, and Recharts dashboards with an event-driven Node.js/MongoDB API.',
    overview:
      'A full-stack support ticket management system built to demonstrate frontend state management, responsive UI engineering, and reliable backend API design with automated testing.',
    purpose:
      'Provide end users and support administrators with a structured triage workflow—combining instant UI responsiveness, shareable filterable ticket views, auditability, and real-time operational visibility.',
    contribution:
      'Architected and developed the entire application across the Next.js/TypeScript frontend and Express/MongoDB backend, including RBAC, token revocation, optimistic caching, analytics visualizations, and API test coverage.',
    features: [
      'Role-based access control (User / Admin) secured with JWT authentication and server-side token revocation.',
      'End-to-end ticket management workflows with URL-synced search, filtering, sorting, and pagination.',
      'Optimistic UI updates powered by TanStack React Query for seamless ticket state transitions.',
      'Interactive Admin analytics dashboards built with Recharts for ticket status and priority distribution.',
      'Event-driven backend architecture using Node.js EventEmitter to power activity logs and user/admin notifications.',
      'Schema validation with Joi, automated backend test suite with Jest and Supertest, and dark/light theme support.',
    ],
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'TanStack React Query',
      'Recharts',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Joi',
      'Jest',
      'Supertest',
    ],
    focusTags: ['Full-Stack App', 'RBAC & Auth', 'Analytics Dashboard'],
  },
  {
    id: 'share-incentive-calculator',
    title: 'Share Incentive Plan Calculator',
    subtitle: 'EquityCalc Hub — Equity & Tax Projection Tool',
    category: 'tools',
    categoryLabel: 'Tools & Web Products',
    badge: 'Financial Tool / Web Product',
    liveUrl: 'https://shareincentivecalculator.com',
    image: equityCalcImg,
    imageAlt: 'Share Incentive Plan Calculator interface displaying equity details and growth projection chart',
    shortDescription:
      'Interactive equity compensation calculator for estimating pre-tax and net after-tax value across RSUs, Stock Options, ESOPs, and UK SIP shares with vesting projections.',
    overview:
      'EquityCalc Hub’s Share Incentive Plan Calculator is an independent web tool that helps employees model the potential value and tax impact of equity grants across multiple plan types.',
    purpose:
      'Simplify complex equity compensation math so employees can compare pre-tax value, estimated tax, and after-tax take-home outcomes under different market growth assumptions.',
    contribution:
      'Built the interactive equity modeling form, multi-currency calculation logic, comparative growth scenario charts, and exportable projection interface.',
    features: [
      'Supports RSUs, Stock Options, ESOPs, and UK SIP shares with multi-currency selection.',
      'Real-time summary cards breaking down Total Value Before Tax, Estimated Tax, and Final Value After Tax.',
      'Interactive Conservative, Moderate, and Aggressive growth projection charts comparing pre-tax vs. net after-tax outcomes.',
      'Year-by-year vesting projections and PDF export with zero sign-up required and dark/light theme support.',
    ],
    techStack: [],
    focusTags: ['Financial Calculator', 'Data Visualization', 'PDF Export'],
  },
  {
    id: 'ads-detailing-studio',
    title: 'ADS Detailing Studio',
    subtitle: 'Automotive Detailing & Protection Business Website',
    category: 'client',
    categoryLabel: 'Client Work',
    badge: 'Client Project / Business Website',
    liveUrl: 'https://adsdetailingstudio.com/',
    image: adsDetailingImg,
    imageAlt: 'ADS Detailing Studio homepage showcasing car detailing services and booking options',
    shortDescription:
      'Production business website delivered for a Lucknow automotive detailing studio featuring service catalogs, transparent pricing, gallery, FAQs, and appointment booking.',
    overview:
      'A commercial business website built and delivered for ADS Detailing Studio (Automotive Detailing Studio in Gomti Nagar, Lucknow) to showcase professional car and bike detailing services online.',
    purpose:
      'Establish a high-trust digital storefront where prospective customers can browse detailing packages, review starting prices, inspect studio work, and book appointments effortlessly.',
    contribution:
      'Designed and built the production-ready client website with clear service presentation, responsive layouts, structured navigation, and direct booking/contact touchpoints.',
    features: [
      'Complete multi-section navigation covering Home, About, Services, Gallery, Blog, FAQ, and Contact.',
      'Structured service catalog spanning interior/exterior detailing, paint correction, 10H/Graphene/Borophene ceramic coatings, PPF, window tinting, and bike detailing.',
      'Conversion-focused Book Appointment and View Services CTAs paired with floating WhatsApp and phone call actions.',
      'Local business trust elements displaying customer ratings, completed vehicles, and studio contact details.',
    ],
    techStack: [],
    focusTags: ['Client Delivery', 'Business Website', 'Service Catalog'],
  },
  {
    id: 'yamuna-holidays',
    title: 'Yamuna Holidays',
    subtitle: 'Char Dham Yatra & Himalayan Travel Website',
    category: 'client',
    categoryLabel: 'Client Work',
    badge: 'Client Project / Travel & Tourism',
    liveUrl: 'https://yamunaholidays.com/',
    image: yamunaHolidaysImg,
    imageAlt: 'Yamuna Holidays website hero showcasing Char Dham Yatra pilgrimage packages',
    shortDescription:
      'Production travel and pilgrimage website built for a Uttarakhand tour operator featuring Char Dham Yatra packages, Himalayan treks, destinations, and inquiry flows.',
    overview:
      'A client travel and tourism website delivered for Yamuna Holidays, a Uttarakhand-based tour operator specializing in Char Dham Yatra pilgrimages and Himalayan trekking experiences.',
    purpose:
      'Help pilgrims and travelers discover curated itineraries across Yamunotri, Gangotri, Kedarnath, and Badrinath, explore regional treks, and connect directly with travel specialists.',
    contribution:
      'Built and delivered a responsive tourism website organizing destination guides, pilgrimage packages, experiential tours, FAQs, and direct customer inquiry channels.',
    features: [
      'Full travel site architecture including About, Destinations, Experiences, Packages, Blog, Gallery, FAQs, and Contact.',
      'Dedicated coverage of Char Dham Yatra circuits (Yamunotri, Gangotri, Kedarnath, Badrinath) alongside Himalayan treks such as Valley of Flowers and Gulabi Kantha.',
      'Clear "Explore Packages" and "Talk to an Expert" calls to action backed by direct phone, email, and WhatsApp support links.',
      'Editorial storytelling highlighting local Garhwali and Kumaoni culture and 15+ seasons of regional guiding experience.',
    ],
    techStack: [],
    focusTags: ['Client Delivery', 'Travel & Tourism', 'Package Discovery'],
  },
];
