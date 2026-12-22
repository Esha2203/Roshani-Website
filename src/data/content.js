/**
 * Centralized, editable content module for Roshani Technologies Pvt. Ltd.
 *
 * Verified details are sourced from https://roshani.net/.
 * Fields marked with "(Editable)" can be updated directly to match your
 * latest corporate brochure, software catalog, or contact channels.
 * No fabricated statistics, awards, or unverified certifications are included.
 */

export const BRAND = {
  shortName: 'Roshani Technologies',
  legalName: 'Roshani Technologies Pvt. Ltd.',
  website: 'https://roshani.net/',
  location: 'Vadodara, Gujarat, India',
  tagline: 'Software Solutions · Design Consultancy · Technical Training',
  copyrightYear: 2026,
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Solutions', href: '#solutions', id: 'solutions' },
  { label: 'Contact Us', href: '#contact', id: 'contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'Roshani Technologies Pvt. Ltd.',
  headline: 'Engineering digital precision for modern industry.',
  description:
    'We partner with engineering, architecture, and enterprise teams to deliver software solutions, CAD/BIM and product design consultancy, hardware readiness, and industry-aligned technical training.',
  primaryCta: 'Get Started',
  secondaryCta: 'Explore Our Services',
  pillars: ['Software Solutions', 'Design Consultancy', 'Technical Training'],
  visualCaption: 'CAD · BIM · Product Design · Enterprise IT',
};

export const ABOUT_CONTENT = {
  eyebrow: 'About Us',
  heading: 'Technology, design expertise, and practical training under one roof.',
  leadStatement:
    'Founded by Mr. Dipak Shah in Vadodara, Roshani Technologies Pvt. Ltd. supports organizations with software systems, architectural and mechanical consultancy, and structured technical upskilling.',
  paragraphs: [
    'We work closely with businesses, engineering studios, and technical teams to bridge design ambition with practical implementation—spanning software deployment, modeling workflows, hardware compatibility, and workforce readiness.',
    'Content note: Additional company history, milestone timelines, or specific corporate profile statements can be added here directly in src/data/content.js.',
  ],
  mission: {
    label: 'Our Mission',
    text: 'To help organizations adopt dependable design, engineering, and IT workflows that improve clarity, coordination, and productivity.',
  },
  vision: {
    label: 'Our Vision',
    text: 'To remain a trusted technology and consultancy partner where continuous learning and engineering discipline power sustainable growth.',
  },
  values: [
    {
      title: 'Technical Rigor',
      description: 'Structured implementation grounded in real-world engineering and design standards.',
    },
    {
      title: 'Continuous Learning',
      description: 'Equipping professionals to adapt effectively as software and workflows evolve.',
    },
    {
      title: 'Practical Alignment',
      description: 'Recommendations shaped around project goals, hardware readiness, and team capability.',
    },
  ],
  leadership: [
    { name: 'Dipak Shah', role: 'Director' },
    { name: 'Jagruti Shah', role: 'Director' },
    { name: 'Roshni Parikh', role: 'Chief Architect' },
    { name: 'Ujala Shah', role: 'Technical Director' },
  ],
};

export const SERVICES = [
  {
    id: 'software-solutions',
    index: '01',
    icon: 'Layers',
    category: 'Service · 01',
    title: 'Software Solutions',
    description:
      'Guidance and implementation for design, engineering, analysis, and manufacturing software aligned to your workflow requirements.',
    fullDescription:
      'We assist enterprises, studios, and engineering departments in selecting, implementing, and maintaining the right software ecosystems for architectural, mechanical, and enterprise IT workflows.',
    highlights: [
      'CAD, BIM & design software consultation',
      'Workflow-aligned licensing & deployment planning',
      'Implementation support for project teams',
      'Integration with existing design processes',
    ],
    inquirySubject: 'Inquiry: Software Solutions',
    note: 'Specific software SKUs and licensing terms can be tailored during consultation. Edit details in src/data/content.js.',
  },
  {
    id: 'architecture-bim-consultancy',
    index: '02',
    icon: 'Compass',
    category: 'Service · 02',
    title: 'Architecture, Interior & Structural Consultancy',
    description:
      'Architectural planning, interior design, BIM coordination, and structural modeling support for building and infrastructure projects.',
    fullDescription:
      'Our consultancy team supports AEC stakeholders across architectural planning, interior execution drawings, Building Information Modeling (BIM) coordination, and structural modeling.',
    highlights: [
      'Architectural planning & drafting support',
      'BIM coordination & modeling workflows',
      'Interior & space visualization support',
      'Structural modeling & documentation',
    ],
    inquirySubject: 'Inquiry: Architecture, Interior & Structural Consultancy',
    note: 'Project scope, deliverables, and timelines are customized per engagement.',
  },
  {
    id: 'product-design-consultancy',
    index: '03',
    icon: 'Box',
    category: 'Service · 03',
    title: 'Product Design Consultancy',
    description:
      'Concept-to-model mechanical and industrial design services covering 3D modeling, surface work, and manufacturing documentation.',
    fullDescription:
      'From initial concept exploration to detailed 3D assemblies and manufacturing drawings, we help product teams translate engineering intent into accurate digital definitions.',
    highlights: [
      'Concept-to-model 3D CAD development',
      'Mechanical & industrial surface modeling',
      'Assembly modeling & design refinement',
      'Manufacturing-ready technical drawings',
    ],
    inquirySubject: 'Inquiry: Product Design Consultancy',
    note: 'Engage our consultancy team with your component requirements for a tailored proposal.',
  },
  {
    id: 'corporate-training',
    index: '04',
    icon: 'GraduationCap',
    category: 'Service · 04',
    title: 'Corporate & Technical Training',
    description:
      'Structured, industry-oriented training programs tailored for corporate teams and professionals adopting modern engineering tools.',
    fullDescription:
      'Designed around practical software usage and real project scenarios, our training programs cover core CAD, BIM, visualization, and engineering disciplines for both individuals and enterprise cohorts.',
    highlights: [
      'Customized corporate team upskilling',
      'Practical CAD, CAM, CAE & BIM curricula',
      'Hands-on, workflow-focused exercises',
      'Editable training schedule & batch formats',
    ],
    inquirySubject: 'Inquiry: Corporate & Technical Training',
    note: 'Training modules and delivery formats (on-site or online) can be customized in coordination with our academic team.',
  },
  {
    id: 'hardware-compatibility',
    index: '05',
    icon: 'Cpu',
    category: 'Service · 05',
    title: 'Hardware Compatibility Services',
    description:
      'Assessment and configuration guidance to keep engineering workstations aligned with demanding design and simulation software.',
    fullDescription:
      'Software performance depends directly on balanced hardware. We help organizations evaluate system compatibility and plan practical workstation specifications for CAD, BIM, and visualization tasks.',
    highlights: [
      'Workstation compatibility assessment',
      'Resource planning for CAD & 3D workloads',
      'Upgrade guidance for existing teams',
      'Alignment between OS, GPU & software requirements',
    ],
    inquirySubject: 'Inquiry: Hardware Compatibility Services',
    note: 'Hardware specifications are reviewed against your active software stack.',
  },
  {
    id: 'skilled-manpower',
    index: '06',
    icon: 'Users',
    category: 'Service · 06',
    title: 'Skilled Manpower Solutions',
    description:
      'Connecting organizations with trained engineering and design professionals aligned with required software and project skills.',
    fullDescription:
      'When teams scale for new engagements, we support talent readiness by connecting employers with technically trained candidates prepared for design, drafting, and modeling environments.',
    highlights: [
      'Tool-ready drafting & modeling talent focus',
      'Alignment with project software platforms',
      'Support for AEC and manufacturing teams',
      'Flexible staffing discussion (editable scope)',
    ],
    inquirySubject: 'Inquiry: Skilled Manpower Solutions',
    note: 'Availability and role profiles are confirmed directly based on project requirements.',
  },
];

export const SOLUTIONS = [
  {
    id: 'aec-bim-platforms',
    category: 'Architecture & BIM',
    title: 'AEC & BIM Workflow Solutions',
    description:
      'Structured software ecosystems and modeling guidance for architecture, interior, and structural teams. Reference platforms listed by the company include AutoCAD, Revit, SketchUp, and MicroStation.',
    fullDescription:
      'Build coordinated building and infrastructure workflows with disciplined 2D drafting, 3D modeling, and BIM collaboration environments. Platform availability and exact editions should be verified directly with our team.',
    highlights: [
      '2D drafting & documentation ecosystems',
      'Parametric BIM modeling & coordination',
      'Architectural & interior concept workflows',
      'Reference platforms: AutoCAD, Revit, SketchUp, MicroStation',
    ],
    imageKey: 'bim',
    imageAlt: 'Isometric 3D architectural BIM wireframe visualization in black, white, and cyan',
    inquirySubject: 'Inquiry: AEC & BIM Workflow Solutions',
    note: 'Editable catalog slot: confirm current authorized software editions and availability directly with Roshani Technologies Pvt. Ltd.',
  },
  {
    id: 'product-engineering-cad',
    category: 'Industrial & Mechanical',
    title: 'Product Design & CAD Systems',
    description:
      'End-to-end digital modeling and engineering workflow support for manufacturing and product development, including reference platforms such as CATIA and parametric CAD tools.',
    fullDescription:
      'Support concept development, precision surface modeling, assembly verification, and manufacturing drawing output using established engineering design environments.',
    highlights: [
      '3D mechanical & surface modeling',
      'Assembly design & detailing workflows',
      'Production-ready technical drawings',
      'Reference platforms: CATIA & industrial CAD suites',
    ],
    imageKey: 'product',
    imageAlt: 'Precision 3D mechanical CAD assembly with cyan contour highlights on dark backdrop',
    inquirySubject: 'Inquiry: Product Design & CAD Systems',
    note: 'Editable catalog slot: specific product modules and licensing options can be updated in src/data/content.js.',
  },
  {
    id: 'visualization-enterprise',
    category: 'Visualization & IT Readiness',
    title: 'Visualization & Team Enablement',
    description:
      'Real-time rendering workflows (such as V-Ray and Enscape), workstation compatibility planning, and customized corporate training programs that help teams execute confidently.',
    fullDescription:
      'Pair design software with practical visualization pipelines, compatible hardware planning, and targeted upskilling so technical teams deliver consistent visual and engineering output.',
    highlights: [
      'Architectural & product rendering workflows',
      'Reference tools: 3ds Max, V-Ray & Enscape',
      'Workstation & environment readiness checks',
      'Role-based corporate training modules',
    ],
    imageKey: 'enterprise',
    imageAlt: 'Minimalist corporate technical studio display showing cyan lattice visualization',
    inquirySubject: 'Inquiry: Visualization & Team Enablement',
    note: 'Editable catalog slot: tailor featured visualization tools and corporate training tracks as needed.',
  },
];

export const WHY_CHOOSE_US = [
  {
    index: '01',
    icon: 'Lightbulb',
    title: 'Innovation',
    description:
      'We stay aligned with evolving CAD, BIM, visualization, and digital engineering workflows so clients adopt practical, modern capabilities rather than outdated processes.',
  },
  {
    index: '02',
    icon: 'CheckCircle2',
    title: 'Quality',
    description:
      'Every consultancy deliverable, software recommendation, and training module is structured around clarity, technical accuracy, and disciplined execution.',
  },
  {
    index: '03',
    icon: 'ShieldCheck',
    title: 'Reliability',
    description:
      'Grounded, transparent communication and dependable technical support ensure organizations can plan software, hardware, and project milestones with confidence.',
  },
  {
    index: '04',
    icon: 'Target',
    title: 'Customer-Focused Solutions',
    description:
      'We tailor our guidance, consultancy scope, and team training formats to fit each organization’s actual project goals, team size, and operational environment.',
  },
];

export const CONTACT_CONTENT = {
  eyebrow: 'Contact Us',
  heading: 'Start a conversation with our team.',
  description:
    'Reach out to discuss software solutions, design consultancy, hardware compatibility, or customized technical training programs.',
  // Verified from https://roshani.net/ — editable in this file
  address: 'Technology Park Roshani, Near Karelibaug Water Tank, Vadodara, Gujarat, India',
  secondaryAddress: '11B Bhavani Society, Karelibaug, Vadodara, Gujarat - 390022 (Alternate reference)',
  email: 'roshani@roshani.net',
  phones: ['+91 94087 88205', '+91 93758 05150'],
  supportPhone: '+91 63510 08797',
  sourceNote: 'Contact details are referenced from roshani.net and can be edited anytime in src/data/content.js.',
  formNotice:
    'Submissions are validated and saved securely via our Node.js backend API.',
};

export const SOCIAL_LINKS = [
  { label: 'Official Website', href: 'https://roshani.net/', external: true, placeholder: false },
  { label: 'LinkedIn (Add URL)', href: '#contact', external: false, placeholder: true },
  { label: 'YouTube (Add URL)', href: '#contact', external: false, placeholder: true },
];

export const INDUSTRIES = [
  { id: 'architecture', icon: 'Building2', title: 'Architecture & Urban Design', description: 'BIM coordination, 2D drafting, visualization workflows for architects and urban planners.' },
  { id: 'construction', icon: 'HardHat', title: 'Construction & Infrastructure', description: 'Project documentation, structural modeling, and site coordination support for construction firms.' },
  { id: 'manufacturing', icon: 'Factory', title: 'Manufacturing & Industrial', description: 'CAD/CAM workflows, 3D modeling, assembly design, and production-ready drawings for manufacturers.' },
  { id: 'engineering', icon: 'Wrench', title: 'Mechanical Engineering', description: 'FEA/simulation-ready models, mechanical assemblies, tolerance analysis, and engineering documentation.' },
  { id: 'interior', icon: 'Sofa', title: 'Interior Design', description: 'Space planning, visualization, material boards, and execution drawings for interior professionals.' },
  { id: 'education', icon: 'BookOpen', title: 'Education & Training Institutes', description: 'Curriculum-aligned software training, lab setup consultancy, and academic batch programs.' },
];

export const HOW_WE_WORK = [
  { step: '01', title: 'Requirement Analysis', description: 'We begin by understanding your project scope, existing tools, team structure, and delivery expectations through structured discussions.' },
  { step: '02', title: 'Planning & Consultation', description: 'Based on your requirements, we propose a tailored solution plan covering software, timelines, training needs, and hardware alignment.' },
  { step: '03', title: 'Implementation', description: 'Our team executes the engagement—software deployment, design consultancy deliverables, or training sessions—with clear milestones and communication.' },
  { step: '04', title: 'Delivery & Support', description: 'We hand over final deliverables, verify outcomes with your team, and provide post-engagement support and documentation.' },
];

export const FAQS = [
  { id: 'faq-1', q: 'What software platforms does Roshani Technologies support?', a: 'We work with CAD, BIM, and engineering design platforms including AutoCAD, Revit, SketchUp, MicroStation, CATIA, and visualization tools such as 3ds Max, V-Ray, and Enscape. The exact editions and availability are confirmed during consultation.' },
  { id: 'faq-2', q: 'Can you provide training for our entire corporate team?', a: 'Yes. We offer customized corporate training programs for teams of all sizes. Programs can be delivered on-site or online and are structured around your team\'s active software stack and project workflows.' },
  { id: 'faq-3', q: 'How do I request a quotation for a project?', a: 'You can use the Request a Quote form on this page, or contact us directly by phone or email. We will schedule a brief call to understand your requirements before preparing a proposal.' },
  { id: 'faq-4', q: 'Do you offer post-implementation support?', a: 'Yes. After delivery, we provide support to ensure smooth adoption of the implemented workflow or software. The scope of support is agreed upon at the start of each engagement.' },
  { id: 'faq-5', q: 'Can you help us assess whether our existing hardware is compatible with new software?', a: 'Yes. Hardware compatibility assessment is a dedicated service. We evaluate your current workstations against the requirements of your target software and recommend practical upgrade paths.' },
  { id: 'faq-6', q: 'What is the typical timeline for a consultancy engagement?', a: 'Timelines vary by scope. A training batch may span a few days to several weeks; a BIM consultancy engagement for a construction project may take several months. We provide timeline estimates after the requirement analysis stage.' },
];

export const PORTFOLIO_PROJECTS = [
  { id: 'proj-1', category: 'BIM & Architecture', title: 'Commercial Complex BIM Coordination', description: 'Full BIM coordination workflow setup for a commercial complex project including clash detection and documentation standards. Sample placeholder — replace with actual project details.', tags: ['Revit', 'BIM', 'AutoCAD'], imageKey: 'bim' },
  { id: 'proj-2', category: 'Product Design', title: 'Industrial Equipment 3D Modeling', description: 'Detailed 3D CAD assembly and manufacturing drawings for industrial equipment. Sample placeholder — replace with actual project details.', tags: ['CATIA', '3D CAD', 'Manufacturing'], imageKey: 'product' },
  { id: 'proj-3', category: 'Corporate Training', title: 'Enterprise CAD Upskilling Program', description: 'Structured multi-week CAD training program for a corporate engineering team. Sample placeholder — replace with actual project details.', tags: ['AutoCAD', 'Training', 'Corporate'], imageKey: 'enterprise' },
  { id: 'proj-4', category: 'Visualization', title: 'Architectural Visualization Project', description: 'High-quality architectural visualization and rendering workflow for a residential development. Sample placeholder.', tags: ['3ds Max', 'V-Ray', 'Visualization'], imageKey: 'bim' },
  { id: 'proj-5', category: 'Interior Design', title: 'Interior Space Planning & Documentation', description: 'Interior layout planning, visualization, and execution drawing package. Sample placeholder.', tags: ['SketchUp', 'Interior', 'Documentation'], imageKey: 'product' },
  { id: 'proj-6', category: 'BIM & Architecture', title: 'Infrastructure Coordination Support', description: 'Structural and MEP BIM coordination for an infrastructure project. Sample placeholder.', tags: ['Revit', 'MicroStation', 'Infrastructure'], imageKey: 'enterprise' },
];

export const BROCHURE = {
  path: '/brochure/roshani-technologies-brochure.pdf',
  label: 'Download Company Brochure',
  note: 'Replace public/brochure/roshani-technologies-brochure.pdf with your actual company brochure PDF.',
};

export const WHATSAPP = {
  number: '919408788205',
  message: 'Hello, I am reaching out from the Roshani Technologies website. I would like to inquire about your services.',
};
