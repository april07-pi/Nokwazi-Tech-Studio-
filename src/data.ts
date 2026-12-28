import { Service, PricingPlan, AddOn, MaintenancePlan, PortfolioItem, FAQItem, ProcessStep } from './types';

export const FOUNDER_INFO = {
  name: 'Nokwazi Nobuhle Xaba',
  role: 'Founder & Lead Full-Stack Engineer',
  email: 'nokwazitechstudio@gmail.com',
  github: 'https://github.com/april07-pi',
  linkedin: 'https://www.linkedin.com/in/nokwazi-nobuhle-xaba-645998306',
  tagline: 'Designing Digital Experiences. Building Websites That Help Businesses Grow.',
  about: `Nokwazi Tech Studio is a growing South African digital studio founded by Nokwazi Nobuhle Xaba. We are highly focused on creating modern, responsive, secure, and user-friendly websites for businesses, entrepreneurs, startups, and organizations looking to establish an authoritative digital presence. 

As a founder deeply passionate about software development, artificial intelligence, modern web technologies, and cybersecurity, Nokwazi channels continuous technical learning and industry best practices into building impactful web experiences. Our studio merges aesthetic precision with clean, high-performance code to deliver modern platforms that inspire confidence and accelerate growth.`
};

export const SERVICES: Service[] = [
  {
    id: 'business',
    title: 'Business Websites',
    description: 'Establish absolute professional authority with a bespoke, fast-loading, and polished corporate web presence.',
    typicalTime: '5–7 working days',
    basePrice: 'R2,500 – R5,000',
    features: ['3–5 Custom Designed Pages', 'Mobile Responsive & Accessible', 'Secure Contact/Leads Forms', 'On-Page SEO Optimization', '1–2 Iteration Revisions'],
    icon: 'Briefcase'
  },
  {
    id: 'portfolio',
    title: 'Portfolio Websites',
    description: 'Showcase your creative works, photographs, or professional resumes inside a highly visual and immersive layout.',
    typicalTime: '5–7 working days',
    basePrice: 'R2,000 – R4,000',
    features: ['Modern Creative Grid Design', 'Interactive Gallery / Projects View', 'Lead Capture Form', 'Fully Mobile Optimized', '1–2 Iteration Revisions'],
    icon: 'Paintbrush'
  },
  {
    id: 'booking',
    title: 'Booking Websites',
    description: 'Allow clients to reserve consultations, services, or events dynamically with direct schedule sync and automated email alerts.',
    typicalTime: '7–10 working days',
    basePrice: 'R3,500 – R6,500',
    features: ['Interactive Booking Calendar', 'Dynamic Service Listings', 'Automated Email Notifications', 'Mobile Responsive Interface', '1–2 Iteration Revisions'],
    icon: 'CalendarDays'
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Websites',
    description: 'A robust online store configured with beautiful checkout flows, shopping carts, secure payment gateways, and inventory control.',
    typicalTime: '10–14 working days',
    basePrice: 'R5,000 – R10,000+',
    features: ['Intuitive Store & Product Setup', 'Interactive Shopping Cart & Checkout', 'Payfast / Yoco Gateway Integration', 'Automated Email Notifications', 'Full Dashboard Training Session'],
    icon: 'ShoppingBag'
  },
  {
    id: 'landing',
    title: 'Landing Pages',
    description: 'High-conversion sales and capture pages tailored to squeeze maximum value from your marketing campaigns or product launches.',
    typicalTime: '3–5 working days',
    basePrice: 'R1,500 – R3,000',
    features: ['Conversion-Focused Flow', 'Interactive Lead Capture Form', 'Optimized Mobile Design', 'Ultra-fast Core Web Vitals', 'Single CTA Navigation'],
    icon: 'Zap'
  },
  {
    id: 'maintenance',
    title: 'Website Maintenance',
    description: 'Ensure your website stays fast, secure, up-to-date, and completely back-up shielded while you focus on business operations.',
    typicalTime: 'Ongoing Monthly',
    basePrice: 'R500 – R1,200',
    features: ['Core Software & Plugin Updates', 'Regular Secure Off-site Backups', 'Minor Content & Text Edits', 'Direct Tech Support Priority'],
    icon: 'Cpu'
  },
  {
    id: 'redesign',
    title: 'Website Redesign',
    description: 'Breathe brand new life into your outdated website with modern layouts, lightning speeds, and updated SEO structures.',
    typicalTime: 'Varies on scale',
    basePrice: 'Custom Quote',
    features: ['Contemporary UX Overhaul', 'Speed & Performance Optimization', 'Responsive & Mobile Refactoring', 'SEO Preservation Mapping'],
    icon: 'Layers'
  },
  {
    id: 'hosting',
    title: 'Hosting Setup',
    description: 'Deployment planning and server setup on lightning-fast, secure cloud servers matching your budget and bandwidth needs.',
    typicalTime: '1–2 working days',
    basePrice: 'R500 – R1,000',
    features: ['Cloud Server Provisioning', 'SSL Certificate Activation', 'Email Inbox Configurations', 'Admin Ownership Handover'],
    icon: 'Server'
  },
  {
    id: 'domain',
    title: 'Domain Connection',
    description: 'Flawless DNS mapping to bind your custom .co.za or .com domain name directly to your active host.',
    typicalTime: '1 working day',
    basePrice: 'R300 – R500',
    features: ['DNS Record Configurations', 'Domain Registration Support', 'Subdomain Architectures', 'CDN Routing Configuration'],
    icon: 'Globe'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'landing',
    name: 'Landing Page',
    priceRange: 'R1,500 – R3,000',
    minPrice: 1500,
    maxPrice: 3000,
    timeline: '3–5 working days',
    features: [
      'Conversion-focused visual hierarchy',
      'Interactive lead/contact form',
      'Mobile responsive architecture',
      'Ultra-fast load speed performance',
      'Basic analytics tracker setup'
    ],
    description: 'Perfect for specific marketing campaigns, single-product drops, or high-converting lead magnets.'
  },
  {
    id: 'portfolio',
    name: 'Portfolio Website',
    priceRange: 'R2,000 – R4,000',
    minPrice: 2000,
    maxPrice: 4000,
    timeline: '5–7 working days',
    features: [
      'Modern bespoke visual showcase',
      'Project details & media galleries',
      'Lead contact / enquiry system',
      'Perfect mobile fluid design',
      '1–2 feedback revision cycles'
    ],
    description: 'Tailor-made for creatives, independent freelancers, photographers, and professional consultants.'
  },
  {
    id: 'business',
    name: 'Basic Business Website',
    priceRange: 'R2,500 – R5,000',
    minPrice: 2500,
    maxPrice: 5000,
    timeline: '5–7 working days',
    features: [
      '3–5 custom structured pages',
      'Fully fluid mobile design',
      'Secure lead & contact form',
      'On-page SEO optimization setup',
      '1–2 feedback revision cycles',
      'Admin dashboard access upon hand-off'
    ],
    description: 'Ideal for local businesses, agencies, and startups seeking professional trust and lead generation.',
    badge: 'Popular'
  },
  {
    id: 'booking',
    name: 'Booking Website',
    priceRange: 'R3,500 – R6,500',
    minPrice: 3500,
    maxPrice: 6500,
    timeline: '7–10 working days',
    features: [
      'Calendar scheduling system',
      'Interactive service list configuration',
      'Automated email confirmations',
      'Mobile fluid appointment tracking',
      '1–2 feedback revision cycles',
      'Integration with external calendars'
    ],
    description: 'Designed for salons, consultants, wellness centers, and any service provider requiring online scheduling.'
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Website',
    priceRange: 'R5,000 – R10,000+',
    minPrice: 5000,
    maxPrice: 10000,
    timeline: '10–14 working days',
    features: [
      'Full inventory & product catalogs',
      'Interactive shopping cart & smooth checkout',
      'Secure payment gateway (Yoco/Payfast/Stripe)',
      'Instant client & admin email alerts',
      'Comprehensive backend training',
      'Basic SEO & analytics configured'
    ],
    description: 'Comprehensive digital storefront built to drive online product sales securely across South Africa.'
  }
];

export const ADD_ONS: AddOn[] = [
  {
    id: 'hosting',
    name: 'Hosting Setup',
    priceRange: 'R500 – R1,000',
    minPrice: 500,
    maxPrice: 1000,
    description: 'Full provisioning of lightning-fast web servers, SSL setup, and secure deployment configurations.'
  },
  {
    id: 'domain',
    name: 'Domain Connection',
    priceRange: 'R300 – R500',
    minPrice: 300,
    maxPrice: 500,
    description: 'Complete DNS routing setup to securely hook your customized domain (e.g., .co.za) to the server.'
  }
];

export const MAINTENANCE_PLANS: MaintenancePlan[] = [
  {
    id: 'monthly',
    name: 'Monthly Maintenance Contract',
    priceRange: 'R500 – R1,200 / month',
    description: 'Covers core CMS/plugin patches, secure cloud backups, small content tweaks, and high-priority customer support.'
  },
  {
    id: 'hourly',
    name: 'Ad-hoc Technical Support',
    priceRange: 'R300 – R500 / hour',
    description: 'On-demand programming support, debugging, and complex design iterations on an hourly basis.'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation & Strategy',
    duration: 'Day 1',
    description: 'We align on your strategic business goals, audience demographic, and key functional specifications.',
    details: 'During this phase, we map out the absolute scope of your website, establish your key calls-to-action (CTAs), and finalize the design guidelines matching your brand identity.'
  },
  {
    number: '02',
    title: 'Design Blueprint',
    duration: 'Days 2–3',
    description: 'We create a modern visual design mockup capturing typography, colors, and layout rhythm.',
    details: 'We build high-fidelity wireframes that showcase exactly how your custom layout will feel across both desktop and mobile layouts, prioritizing accessibility and aesthetic balance.'
  },
  {
    number: '03',
    title: 'Engineered Development',
    duration: 'Days 4–7',
    description: 'We transform approved blueprints into clean, optimized React/Tailwind code with fluid animations.',
    details: 'Our core build is optimized for fast loading speeds, absolute responsiveness, and search engines. We write semantic code, secure database/booking parameters, and configure admin dashboards.'
  },
  {
    number: '04',
    title: 'QA Review & Revisions',
    duration: 'Days 8–9',
    description: 'We run responsive layouts, cross-browser compatibility, and performance tests prior to your signoff.',
    details: 'We execute comprehensive quality checks for speed index, responsive design breakpoints, and SEO schema validation. This is when we integrate any client revision feedback.'
  },
  {
    number: '05',
    title: 'Launch & Handover',
    duration: 'Day 10',
    description: 'We connect your domain, deploy onto the server, and hand over admin access with video tutorials.',
    details: 'We handle live domain connection, security audits, SSL certificate enablement, and deliver training on how to use your backend admin console to publish updates.'
  }
];

export const PORTFOLIO_PROJECTS: PortfolioItem[] = [
  {
    id: 'kodemamas',
    title: 'KodeMamas',
    category: 'Educational Technology Platform',
    description: 'An educational technology platform designed to empower Black mothers and girls in South African townships by making coding education more accessible. The platform focuses on providing an engaging learning experience while showcasing modern web development practices, responsive design, and scalable cloud deployment.',
    client: 'Nokwazi Tech Studio / Educational Initiative',
    year: '2025',
    imageAlt: 'KodeMamas Learning Platform Interface',
    bgGradient: 'from-fuchsia-900/60 via-purple-950/40 to-slate-950',
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Cloud Run', 'TypeScript', 'Docker'],
    link: 'https://kodemamas-416694522415.europe-west2.run.app'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'How long does it take to build a basic business website?',
    answer: 'A standard business website typically takes 5–7 working days to design, develop, test, and deploy. Complex booking calendars or multi-product e-commerce platforms can take 7–14 working days.',
    category: 'Timeline'
  },
  {
    id: 'faq2',
    question: 'Are there any recurring costs after the website is built?',
    answer: 'Once handed over, your only recurring costs are standard domain renewal (typically R100–R250/year for .co.za) and web hosting (usually R99–R250/month depending on traffic). If needed, we also offer complete maintenance support contracts starting from R500/month.',
    category: 'Pricing'
  },
  {
    id: 'faq3',
    question: 'Do I get admin access to edit content myself?',
    answer: 'Absolutely! Complete administrative access is transferred to you upon live handover. We also provide a free, hands-on, basic dashboard training session (or simple custom screen-record tutorials) so you can easily update products, blogs, or business details.',
    category: 'Control'
  },
  {
    id: 'faq4',
    question: 'What is required from my side to start building?',
    answer: 'To kick off the design phase, you will need to provide your brand logo, any high-quality product/team images, text draft copy for your pages, and your custom domain name preference. If you do not have logo files or copy yet, we can guide you or assist with basic placeholders during development.',
    category: 'Process'
  },
  {
    id: 'faq5',
    question: 'How does payment and project kick-off work?',
    answer: 'We operate on a standard professional milestone model: a 50% deposit to secure your slot and kickstart strategy and visual blueprinting, and the remaining 50% is due once the final staging site is fully reviewed and approved by you, right before we take the site live on your domain.',
    category: 'Pricing'
  },
  {
    id: 'faq6',
    question: 'Will my website look good and load fast on mobile devices?',
    answer: 'Yes, 100%. Over 70% of South African web traffic comes from mobile networks. Every single website built by Nokwazi Tech Studio is custom engineered using mobile-first grids, responsive sizing, and asset compressions to ensure lightning-fast speeds even on mobile data.',
    category: 'Technical'
  }
];
