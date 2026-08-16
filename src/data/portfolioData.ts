import {
  WorkExperience,
  SkillCategory,
  AIDigitalSkill,
  ProjectConcept,
  EducationItem,
  CertificationItem,
  ContactInfo,
} from '../types';

export const contactData: ContactInfo = {
  name: 'Balbir Singh',
  email: 'balbirsingh0894@gmail.com',
  phone: '+918527465077',
  phoneDisplay: '8527465077',
  location: 'Sikar, Rajasthan, India',
  linkedinUrl: 'https://www.linkedin.com/in/balbir-singh-operations',
  roleTitle: 'Operations Analyst | AI & Automation Enthusiast',
};

export const aboutHighlights = [
  {
    title: 'Operations',
    description: 'Process accuracy, SLA/TAT management and workflow execution.',
    icon: 'Layers',
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    title: 'AI & Technology',
    description: 'Artificial Intelligence, AI tools and Prompt Engineering.',
    icon: 'Sparkles',
    accent: 'from-indigo-500 to-purple-600',
  },
  {
    title: 'Customer Experience',
    description: 'Customer support, troubleshooting and service operations.',
    icon: 'Headphones',
    accent: 'from-emerald-500 to-teal-600',
  },
];

export const experiences: WorkExperience[] = [
  {
    id: 'dxc',
    role: 'Analyst II Business Services Process',
    company: 'DXC Technology',
    period: 'November 2022 – February 2026',
    location: 'Noida, India',
    category: 'Operations & Insurance',
    responsibilities: [
      'Managed end-to-end U.S. life insurance backend operations.',
      'Processed policy documentation.',
      'Updated sensitive customer information accurately.',
      'Followed U.S. regulatory requirements.',
      'Maintained internal quality standards.',
      'Maintained daily production trackers.',
      'Met SLA/TAT requirements.',
      'Managed assigned case volumes.',
    ],
    skillsHighlighted: [
      'U.S. Life Insurance Operations',
      'Regulatory Compliance',
      'Data Management',
      'SLA/TAT Management',
      'Quality Control',
    ],
  },
  {
    id: 'concentrix',
    role: 'Advisor II – Chat Support',
    company: 'Concentrix',
    period: 'June 2021 – October 2022',
    location: 'Gurugram, India',
    category: 'Customer Support & Telecom',
    responsibilities: [
      'Handled U.S. Telecom customer queries through live chat.',
      'Supported mobile, broadband, billing, network and device-related issues.',
      'Assisted customers with plans, usage, billing, payments and service requests.',
      'Diagnosed common technical problems.',
      'Provided step-by-step troubleshooting.',
    ],
    skillsHighlighted: [
      'Telecom Customer Support',
      'Technical Troubleshooting',
      'Live Chat Operations',
      'Billing & Account Management',
      'Customer Resolution',
    ],
  },
  {
    id: 'amazon',
    role: 'Customer Service Associate',
    company: 'Amazon Development Center',
    period: 'October 2019 – March 2021',
    location: 'Noida, India',
    category: 'Customer Support & Telecom',
    responsibilities: [
      'Delivered customer service and support in a fast-paced environment adhering to customer-first standards.',
    ],
    skillsHighlighted: ['Customer Service', 'Problem Resolution', 'Communication', 'Service Standards'],
  },
  {
    id: 'park-hotels',
    role: 'Bar Captain',
    company: 'The Park Hotels',
    period: 'May 2017 – June 2018',
    location: 'Delhi, India',
    category: 'Hospitality & Services',
    skillsHighlighted: ['Hospitality Operations', 'Service Excellence', 'Team Coordination'],
  },
  {
    id: 'taj-hotels',
    role: 'Butler',
    company: 'Taj Hotels Resorts and Palaces',
    period: 'January 2014 – October 2014',
    location: 'Delhi, India',
    category: 'Hospitality & Services',
    skillsHighlighted: ['Luxury Hospitality', 'Personalized Guest Service', 'Standards Compliance'],
  },
  {
    id: 'hyatt-regency',
    role: 'GSA',
    company: 'Hyatt Regency',
    period: 'December 2013 – September 2014',
    location: 'India',
    category: 'Hospitality & Services',
    skillsHighlighted: ['Guest Service Operations', 'Frontline Coordination', 'Hospitality Standards'],
  },
  {
    id: 'taj-jai-mahal',
    role: 'Guest Service Associate',
    company: 'Taj Jai Mahal Palace, Jaipur',
    period: 'April 2012 – September 2013',
    location: 'Jaipur, India',
    category: 'Hospitality & Services',
    skillsHighlighted: ['Guest Relationship', 'Service Standards', 'Operational Hospitality'],
  },
  {
    id: 'courtyard-marriott',
    role: 'Trainee',
    company: 'Courtyard by Marriott',
    period: '2010 – 2011',
    location: 'India',
    category: 'Hospitality & Services',
    skillsHighlighted: ['Foundational Operations', 'Guest Service Training', 'Service Protocols'],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Operations & Insurance',
    description: 'Process governance, strict SLA compliance, and regulatory adherence.',
    iconName: 'ShieldCheck',
    skills: [
      { name: 'U.S. Life Insurance Operations', focus: 'Policy processing & document management', level: 'Core Strength' },
      { name: 'Operations Management', focus: 'Case volume tracking & execution', level: 'Core Strength' },
      { name: 'Regulatory Compliance', focus: 'U.S. insurance guidelines & privacy standards', level: 'Core Strength' },
      { name: 'SLA/TAT Management', focus: 'Strict adherence to turnaround times', level: 'Core Strength' },
      { name: 'Data Management', focus: 'Production trackers & accurate records', level: 'Core Strength' },
    ],
  },
  {
    title: 'AI & Digital Tools',
    description: 'Modern prompt craft, AI workflow tools, and automation concepting.',
    iconName: 'Sparkles',
    skills: [
      { name: 'Artificial Intelligence', focus: 'AI concepts, model interaction & workflows', level: 'Continuous Exploration' },
      { name: 'Prompt Engineering', focus: 'Structured prompts for text & operational tasks', level: 'Applied Knowledge' },
      { name: 'AI Tools', focus: 'Productivity acceleration & knowledge synthesis', level: 'Applied Knowledge' },
      { name: 'Workflow Optimization', focus: 'Identifying friction and streamlining steps', level: 'Applied Knowledge' },
      { name: 'Automation Concepts', focus: 'Systematic task efficiency exploration', level: 'Continuous Exploration' },
    ],
  },
  {
    title: 'Customer & Technical Support',
    description: 'Real-time multi-channel support and methodical technical diagnosis.',
    iconName: 'Headphones',
    skills: [
      { name: 'Customer Service', focus: 'Customer-first communication & resolution', level: 'Core Strength' },
      { name: 'Telecom Customer Support', focus: 'Mobile, broadband & account inquiries', level: 'Professional Experience' },
      { name: 'Technical Troubleshooting', focus: 'Step-by-step diagnostic workflows', level: 'Professional Experience' },
    ],
  },
  {
    title: 'Hospitality & Service Excellence',
    description: 'High-touch guest relations, luxury brand standards, and team coordination.',
    iconName: 'Award',
    skills: [
      { name: 'Hospitality Operations', focus: 'Guest journey & precision service delivery', level: 'Professional Experience' },
    ],
  },
];

export const aiDigitalSkills: AIDigitalSkill[] = [
  {
    title: 'Artificial Intelligence',
    tagline: 'Applied AI Exploration',
    description: 'Understanding LLM capabilities, multi-modal applications, and how AI can augment decision-making in high-volume enterprise operations.',
    iconName: 'Brain',
    practicalApplications: [
      'Document parsing and summarization analysis',
      'Knowledge base query structuring',
      'Context-aware response scaffolding',
    ],
    tag: 'Foundation',
  },
  {
    title: 'Prompt Engineering',
    tagline: 'Precision Instruction Design',
    description: 'Designing structured, few-shot, and role-based prompts to extract deterministic, high-accuracy outputs for operational templates and customer communications.',
    iconName: 'Terminal',
    practicalApplications: [
      'Role-based system prompt crafting',
      'Data extraction from unstructured customer requests',
      'Standard Operating Procedure (SOP) quick-referencing',
    ],
    tag: 'Core Technique',
  },
  {
    title: 'AI Tools & Productivity',
    tagline: 'Modern Tooling Stack',
    description: 'Leveraging cutting-edge generative AI assistants to draft reports, accelerate research, refine correspondence, and audit repetitive operational tasks.',
    iconName: 'Wrench',
    practicalApplications: [
      'Daily documentation draft generation',
      'Complex query breakdown & step synthesis',
      'Drafting policy query summaries',
    ],
    tag: 'Productivity',
  },
  {
    title: 'Workflow Optimization',
    tagline: 'Eliminating Operational Waste',
    description: 'Analyzing manual bottlenecks in life insurance and customer support workflows to formulate lean, error-resistant procedural improvements.',
    iconName: 'TrendingUp',
    practicalApplications: [
      'Turnaround time (TAT) reduction strategies',
      'Standardized checklists for case reviews',
      'Handoff friction point reduction',
    ],
    tag: 'Efficiency',
  },
  {
    title: 'Data Management & Tracking',
    tagline: 'Data Integrity & Tracking',
    description: 'Maintaining accurate production sheets, case status logs, and tracking metrics to ensure transparency and SLA compliance.',
    iconName: 'Database',
    practicalApplications: [
      'Daily production tracker maintenance',
      'Quality score reconciliation',
      'Auditing case status fidelity',
    ],
    tag: 'Quality Assurance',
  },
  {
    title: 'Automation Concepts',
    tagline: 'Digital Transformation',
    description: 'Exploring conceptual pathways for integrating rule-based automation with AI triggers to expedite recurring customer and back-office requests.',
    iconName: 'Cpu',
    practicalApplications: [
      'Smart case routing architecture concepts',
      'Auto-tagging customer inquiries',
      'Proactive SLA breach warning concepts',
    ],
    tag: 'Future Readiness',
  },
];

export const projectConcepts: ProjectConcept[] = [
  {
    id: 'ai-productivity',
    title: 'AI Productivity Concepts',
    badge: 'Concept / Personal Exploration',
    summary: 'Exploring practical AI tools and prompts for improving everyday operational productivity, document drafting, and knowledge lookup.',
    iconName: 'Sparkles',
    tags: ['AI Tools', 'Prompt Engineering', 'Productivity', 'Operations'],
    problemStatement: 'Operations analysts spend significant time manually synthesizing policy guidelines, drafting repetitive customer correspondence, and verifying compliance criteria across disparate reference documents.',
    explorationApproach: 'Explored structured prompt templates, standardized few-shot framing, and AI tool workflows that assist analysts in quickly cross-referencing SOPs while retaining human-in-the-loop validation for 100% compliance fidelity.',
    keyOutcomes: [
      'Structured prompt library design for rapid document summarization',
      'Framework for extracting key policy identifiers from lengthy service requests',
      'Template for converting complex U.S. telecom plan terms into clear customer explanations',
    ],
  },
  {
    id: 'workflow-optimization',
    title: 'Workflow Optimization',
    badge: 'Concept / Personal Exploration',
    summary: 'Concepts for simplifying repetitive operational workflows using technology, structured checklists, and lightweight automation frameworks.',
    iconName: 'Workflow',
    tags: ['Process Improvement', 'SLA Management', 'Quality Control', 'TAT Reduction'],
    problemStatement: 'High-volume back-office processing often experiences latency during case handoffs, manual data cross-checks, and production tracker updates, increasing the risk of SLA breaches.',
    explorationApproach: 'Outlined a modular checklist methodology and daily tracking system concept that reduces manual touchpoints, highlights impending TAT deadlines, and enforces data accuracy checkpoints before case submission.',
    keyOutcomes: [
      'Standardized pre-flight review checklist concept for insurance policy updates',
      'Proactive SLA pacing model to balance daily case allocations evenly',
      'Error-prevention verification steps for sensitive customer PII handling',
    ],
  },
  {
    id: 'digital-cx',
    title: 'Digital Customer Experience',
    badge: 'Concept / Personal Exploration',
    summary: 'Ideas for improving customer interactions through digital tools, AI-assisted troubleshooting flows, and process optimization.',
    iconName: 'MessageSquare',
    tags: ['Customer Support', 'Telecom CX', 'Troubleshooting', 'Digital Service'],
    problemStatement: 'Live chat support in telecom environments often encounters repetitive diagnostics for device and network troubleshooting, which can extend customer hold times and reduce first-contact resolution.',
    explorationApproach: 'Conceptualized a step-by-step guided diagnostic hierarchy that pairs frontline agent empathy with pre-structured troubleshooting trees and AI-suggested diagnostic questions.',
    keyOutcomes: [
      'Tiered diagnostic flowcharts for mobile, broadband, and billing inquiries',
      'Tone-aligned customer response templates for sensitive billing queries',
      'Knowledge lookup framework designed to accelerate live chat resolution speed',
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    institution: 'Heritage Institute of Hotel and Tourism',
    degree: 'BSCHMCTTT – Hotel Management',
    period: 'April 2009 – March 2012',
    location: 'India',
  },
  {
    institution: 'CRPF Public School, Rohini, New Delhi',
    degree: 'Hotel, Motel and Restaurant Management',
    period: '2000 – 2009',
    location: 'New Delhi, India',
  },
];

export const languages = ['English', 'Rajasthani', 'Hindi'];

export const certifications: CertificationItem[] = [
  {
    title: 'AI Tools Workshop',
    category: 'Technology & AI',
  },
  {
    title: 'Retail Management',
    category: 'Operations & Management',
  },
];
