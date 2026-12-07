export interface Service {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  introduction: string;
  covers: string[];
  capabilities: string[];
  art: 'branding' | 'marketing' | 'web' | 'multimedia' | 'automation';
}

export const SERVICES: Service[] = [
  {
    slug: 'multimedia-ai-creative-production',
    number: '01',
    title: 'Multimedia & AI Creative Production',
    shortTitle: 'Multimedia & AI Creative Production',
    tagline: 'Stories rendered in motion and dimension.',
    introduction:
      'From cinematic video and motion graphics to 3D modelling and AI-assisted filmmaking, we produce rich visual content that captures imagination and communicates your message with clarity and craft.',
    covers: [
      'Video production, editing and motion graphics',
      '2D and 3D animation and modelling',
      'Product and architectural visualisation',
      'AI creative production and filmmaking',
    ],
    capabilities: [
      'Video production and editing',
      'Motion graphics',
      '2D and 3D animation',
      '3D modelling and design',
      'Product visualisation',
      'Architectural visualisation',
      'AI creative production and filmmaking',
    ],
    art: 'multimedia',
  },
  {
    slug: 'web-digital-product-solutions',
    number: '02',
    title: 'Web & Digital Product Solutions',
    shortTitle: 'Web & Digital Product Solutions',
    tagline: 'Digital experiences engineered to perform.',
    introduction:
      'Your website and digital products are often the first point of contact between your business and its audience. We design and build fast, beautiful and reliable digital experiences that serve your customers, strengthen your brand and support your business goals.',
    covers: [
      'Website design and development',
      'E-commerce and web applications',
      'UI/UX and product design',
      'Wireframing, prototyping and experience design',
    ],
    capabilities: [
      'Website design and development',
      'E-commerce',
      'Web applications',
      'UI/UX design',
      'Product design',
      'Wireframing and prototyping',
      'Digital experience design',
    ],
    art: 'web',
  },
  {
    slug: 'digital-marketing-growth',
    number: '03',
    title: 'Digital Marketing & Growth',
    shortTitle: 'Digital Marketing & Growth',
    tagline: 'Turning attention into measurable growth.',
    introduction:
      'Visibility without strategy is noise. We plan and run digital marketing that connects your brand with the right audiences, builds lasting engagement and turns channels into dependable engines of growth.',
    covers: [
      'Full-funnel digital marketing strategy',
      'Social media content and management',
      'Search visibility and digital advertising',
      'Campaign development and growth planning',
    ],
    capabilities: [
      'Digital marketing strategy',
      'Social media marketing and management',
      'Content marketing',
      'Search engine optimisation',
      'Digital advertising',
      'Campaign development',
      'Digital growth strategy',
    ],
    art: 'marketing',
  },
  {
    slug: 'branding-creative-design',
    number: '04',
    title: 'Branding & Creative Design',
    shortTitle: 'Branding & Creative Design',
    tagline: 'Identities that are impossible to ignore.',
    introduction:
      'A strong brand is the foundation of every meaningful connection with your audience. We craft distinctive identities, thoughtful design systems and polished creative assets that give your business a clear, confident voice across every touchpoint.',
    covers: [
      'Brand strategy',
      'Visual identity systems',
      'Marketing and communication design',
      'Corporate stationery and collateral',
    ],
    capabilities: [
      'Brand strategy',
      'Logo design',
      'Visual identity',
      'Brand guidelines',
      'Graphic design',
      'Corporate identity',
      'Marketing and communication design',
    ],
    art: 'branding',
  },
  {
    slug: 'ai-automation-technology-solutions',
    number: '05',
    title: 'AI Automation & Technology Solutions',
    shortTitle: 'AI Automation & Technology Solutions',
    tagline: 'Intelligent systems that work while you sleep.',
    introduction:
      'Technology should remove friction, not create it. We design intelligent assistants, automated workflows and integrated business systems that streamline operations and prepare your organisation for what comes next.',
    covers: [
      'AI assistants and intelligent workflows',
      'Workflow automation and integrations',
      'Software and business applications',
      'Digital transformation and technology consulting',
    ],
    capabilities: [
      'AI assistants',
      'Workflow automation',
      'System and application integrations',
      'Software and business applications',
      'Digital transformation',
      'Technology consulting and solutions',
    ],
    art: 'automation',
  },
];

export const COMPANY_DESCRIPTION =
  'Cre8tiveX Solutions is a forward-thinking creative, digital and technology-based solutions company that helps businesses and organisations establish distinctive identities, strengthen their digital presence, improve operations and embrace emerging technologies.';

export const VISION =
  'To become a leading creative and technology solutions company, empowering businesses to unlock opportunities, strengthen their digital presence, expand their reach and achieve sustainable growth.';

export const MISSION =
  'To deliver creative, digital and technology-based solutions that help businesses build strong identities, connect with their audiences, streamline operations and realise their business objectives.';

export const CORE_VALUES = [
  { title: 'Innovation', description: 'We explore new ideas and emerging technologies to create better outcomes.' },
  { title: 'Creativity', description: 'Original thinking shapes everything we design, build and deliver.' },
  { title: 'Excellence', description: 'We hold our work to a standard we would be proud to sign.' },
  { title: 'Integrity', description: 'We act honestly, transparently and in the best interest of our clients.' },
  { title: 'Collaboration', description: 'The best solutions are built with our clients, not just for them.' },
  { title: 'Adaptability', description: 'We evolve with technology, markets and the needs of our clients.' },
];

export const CONTACT = {
  calendly: {
    label: 'Book a Discovery Call',
    value: '30-minute consultation',
    href: 'https://calendly.com/cre8tivexsolutions/30min',
  },
  whatsapp: { label: 'WhatsApp', value: 'Chat with our team', href: 'https://wa.link/6n0qfo' },
  email: { label: 'Email', value: 'info@cre8tiverse.com', href: 'mailto:info@cre8tiverse.com' },
  phone: { label: 'Phone', value: '+234(0)8065353480', href: 'tel:+2348065353480' },
};

export const LOGO = {
  wordmark: 'https://res.cloudinary.com/gwxmahq4/image/upload/v1796310758/Wordmark.png',
  monogram: 'https://res.cloudinary.com/gwxmahq4/image/upload/v1796309531/PNG.png',
  secondary: 'https://res.cloudinary.com/gwxmahq4/image/upload/v1796470731/Secondary_Logo.png',
  footer: 'https://res.cloudinary.com/gwxmahq4/image/upload/v1796473558/ROudned_corners_Logo.png',
};

export const SOCIAL = [
  { platform: 'x', label: 'X', href: 'https://x.com/thecre8tiveX' },
  { platform: 'instagram', label: 'Instagram', href: 'https://instagram.com/thecre8tivex' },
  { platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/thecre8tivex' },
];
