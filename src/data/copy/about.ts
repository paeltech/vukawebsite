export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  href?: string;
  credentials: string[];
}

export interface OperatingPrinciple {
  title: string;
  body: string;
}

export const aboutPage = {
  header: {
    eyebrow: 'About Vuka',
    headline: 'Talent is everywhere. Opportunity should be too.',
    subcopy: 'We believe the ability to build a successful enterprise should not be determined by where someone is born, how much capital they have or the networks they can access.',
    body: 'Vuka exists to democratize venture creation by making the knowledge, capabilities and resources required to build successful companies more accessible, efficient and repeatable.',
    cta: 'Build with Vuka',
  },
  narrative: [
    {
      label: 'Our conviction',
      headline: 'Rethinking how ventures are built.',
      paragraphs: [
        'Africa does not lack entrepreneurial talent, ambition or problems worth solving. What remains scarce is the infrastructure that consistently turns these ingredients into sustainable enterprises.',
        'Too often, founders are expected to independently assemble the expertise, technology, capital and operating capabilities needed to build a business. This fragmentation makes entrepreneurship unnecessarily expensive, slow and risky.',
        'We believe there is a better way.',
        'By institutionalizing operating experience, consolidating resources and building reusable systems, we can reduce the cost and complexity of venture creation while improving the conditions for success.',
      ],
    },
    {
      label: 'Who we are',
      headline: 'An engine for venture creation.',
      paragraphs: [
        'Vuka Ventures is a venture development organization designed to systematically create and grow companies that solve meaningful problems and unlock economic opportunities.',
        'We bring together entrepreneurial talent, experienced operators, institutional knowledge, technology and strategic partners within a shared venture-building infrastructure.',
        'Rather than reinventing the process with every new company, we aim to compound knowledge, capabilities and resources across ventures, making each successive venture more informed and potentially more efficient to build.',
        'We do not simply prepare founders to build. We build with them.',
      ],
    },
    {
      label: 'Built for market realities',
      headline: 'Built efficiently. Designed to thrive.',
      paragraphs: [
        'We see resource constraints as design considerations that demand better innovation.',
        'The markets we operate in require companies to deliver meaningful value at accessible price points, navigate infrastructure limitations and achieve sustainable economics without depending on abundant capital.',
        'We build with these realities in mind from day one.',
        'Our ambition is to create companies that are capital-efficient by design, operationally resilient and capable of scaling in markets where resources are limited but opportunities are abundant.',
        'A business that can create exceptional value with fewer resources is better positioned to compete, adapt and endure.',
      ],
    },
  ],
  efficiency: {
    headline: 'Efficiency at every level.',
    signature: 'Build with less. Create more.',
    models: [
      { label: 'The engine', headline: 'Build with less.', items: ['Shared operating capabilities', 'Reusable technology', 'Institutional knowledge', 'Pooled expertise', 'Disciplined capital deployment'] },
      { label: 'The ventures', headline: 'Create more with less.', items: ['Accessible products and services', 'Lean operating models', 'Sustainable unit economics', 'Resource-efficient innovation', 'Resilience in underserved markets'] },
    ],
    outcome: 'Greater economic value per resource invested.',
    body: 'Our ambition: more viable enterprises. More economic opportunities. More sustainable impact.',
  },
  purpose: [
    { label: 'Our mission', body: 'To expand economic opportunities by making venture creation more accessible, capital-efficient and repeatable, while building companies that deliver sustainable value in underserved markets.' },
    { label: 'Our vision', body: 'A world where entrepreneurial potential is not limited by access to resources, and where emerging markets become engines of globally relevant innovation and shared prosperity.' },
  ],
  principles: {
    headline: 'The principles behind everything we build.',
    rows: [
      { title: 'Execution over advice.', body: 'We embed practical expertise and operating capabilities into the venture-building process, working alongside founders to turn opportunities into functioning businesses.' },
      { title: 'Efficiency by design.', body: 'We use shared technology, expertise, infrastructure and institutional knowledge to minimize unnecessary duplication, reduce venture creation costs and maximize the value of every resource deployed.' },
      { title: 'Built for market realities.', body: 'We design business models, products and operations around the economic, infrastructural and behavioral realities of the markets we serve.' },
      { title: 'Sustainability over dependency.', body: 'We prioritize viable business models, disciplined resource allocation and sustainable unit economics over growth that depends on continuous external funding.' },
      { title: 'Knowledge that compounds.', body: 'Every venture can contribute to a growing institutional foundation of knowledge, technology, relationships and operating experience that strengthens future ventures.' },
      { title: 'Economic opportunity at scale.', body: 'The value of entrepreneurship extends beyond individual founders. It creates employment, improves productivity, expands access to essential services and strengthens local economies.' },
    ],
  },
  foundation: {
    label: 'Our foundation',
    headline: 'Experience turned into institutional capability.',
    paragraphs: [
      'Vuka is being established on the foundation of its founding team’s hands-on experience in entrepreneurship, technology development and venture building.',
      'Founder Paul Mandele’s work spans company building, innovation hubs, accelerator programmes and corporate ventures across East Africa. That experience has taught us that entrepreneurial success should not depend solely on individual founders discovering everything for themselves.',
      'We are translating these lessons into an institutional capability that can be shared, refined and deployed repeatedly, reducing the barriers between entrepreneurial ambition and successful enterprise creation.',
      'Our goal is to build an institution that becomes increasingly effective at creating successful companies.',
    ],
  },
  closing: {
    headline: 'Building enterprises. Expanding possibilities.',
    paragraphs: [
      'We envision a future where more young people become creators of economic opportunities rather than simply seekers of them.',
      'Where underserved markets are recognized as sources of innovation. And where limited resources do not limit the scale of what can be achieved.',
      'We are building Vuka to help make that future possible.',
    ],
  },
} as const;
