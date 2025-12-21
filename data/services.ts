export interface Service {
  id: string;
  title: string;
  category: 'service' | 'product';
  description: string;
  whoFor: string[];
  typicalOutputs: string[];
  engagementTimebox: string;
  requirements: string[];
  sampleDeliverables?: string[];
}

export const services: Service[] = [
  {
    id: 'advisory-strategy',
    title: 'Advisory & Strategy',
    category: 'service',
    description: 'Strategic guidance on AI/digital governance, policy frameworks, and digital transformation roadmaps.',
    whoFor: ['Government ministries', 'UNDP projects', 'Development partners'],
    typicalOutputs: ['Strategic roadmap', 'Policy recommendations', 'Governance framework', 'Risk assessment'],
    engagementTimebox: '2-4 weeks',
    requirements: ['Clear objectives', 'Stakeholder availability', 'Access to relevant documents'],
    sampleDeliverables: ['Strategic plan document', 'Policy brief', 'Presentation deck'],
  },
  {
    id: 'service-design',
    title: 'Service/System Design & Architecture',
    category: 'service',
    description: 'End-to-end design of digital services and system architecture for government and UNDP initiatives.',
    whoFor: ['Government agencies', 'UNDP projects', 'Local government institutions'],
    typicalOutputs: ['System architecture', 'Service design blueprint', 'Technical specifications', 'Implementation plan'],
    engagementTimebox: '4-8 weeks',
    requirements: ['Business requirements', 'Technical constraints', 'User research data'],
    sampleDeliverables: ['SRS document', 'Architecture diagrams', 'Design mockups'],
  },
  {
    id: 'data-governance',
    title: 'Data Governance & DPI Guidance',
    category: 'service',
    description: 'Guidance on data governance frameworks, interoperability standards, and Digital Public Infrastructure (DPI) implementation.',
    whoFor: ['Government ministries', 'UNDP projects', 'Development partners'],
    typicalOutputs: ['Data governance framework', 'DPI mapping report', 'Interoperability standards', 'Implementation guide'],
    engagementTimebox: '3-6 weeks',
    requirements: ['Current system documentation', 'Data inventory', 'Stakeholder mapping'],
    sampleDeliverables: ['Governance framework', 'DPI assessment report', 'Standards documentation'],
  },
  {
    id: 'ai-pilot',
    title: 'AI Pilot / PoC / Sandbox',
    category: 'service',
    description: 'Rapid prototyping and proof-of-concept development for AI solutions in a controlled sandbox environment.',
    whoFor: ['Government agencies', 'UNDP projects', 'Innovation partners'],
    typicalOutputs: ['Working prototype', 'PoC report', 'Feasibility assessment', 'Scaling recommendations'],
    engagementTimebox: '4-12 weeks',
    requirements: ['Use case definition', 'Data access (if applicable)', 'Technical requirements'],
    sampleDeliverables: ['Prototype application', 'PoC documentation', 'Demo video'],
  },
  {
    id: 'cdaas',
    title: 'Capacity Development as a Service (CDaaS)',
    category: 'service',
    description: 'Structured capacity building programs including training, workshops, bootcamps, and ongoing support.',
    whoFor: ['Government officials', 'UNDP staff', 'Project teams', 'Partners'],
    typicalOutputs: ['Training completion certificates', 'Skill assessments', 'Resource materials', 'Follow-up support'],
    engagementTimebox: '1-8 weeks (varies by program)',
    requirements: ['Participant list', 'Learning objectives', 'Venue/logistics'],
    sampleDeliverables: ['Training materials', 'Recorded sessions', 'Assessment results'],
  },
  {
    id: 'monitoring-assessment',
    title: 'Monitoring, Assessment & QA',
    category: 'service',
    description: 'Quality assurance, monitoring frameworks, and assessment services for digital initiatives.',
    whoFor: ['UNDP projects', 'Government programs', 'Development partners'],
    typicalOutputs: ['QA report', 'Monitoring framework', 'Assessment findings', 'Recommendations'],
    engagementTimebox: '2-6 weeks',
    requirements: ['Access to deliverables', 'Quality criteria', 'Assessment scope'],
    sampleDeliverables: ['QA report', 'Monitoring dashboard', 'Assessment document'],
  },
];

export const products: Service[] = [
  {
    id: 'ai-agent',
    title: 'AI Agent / Assistants',
    category: 'product',
    description: 'Intelligent AI assistants for public FAQ support and internal resource access (with strong guardrails).',
    whoFor: ['Public users', 'UNDP staff', 'Project teams'],
    typicalOutputs: ['Deployed AI agent', 'Integration documentation', 'Usage analytics'],
    engagementTimebox: '2-4 weeks',
    requirements: ['Knowledge base', 'Access requirements', 'Deployment environment'],
    sampleDeliverables: ['AI agent application', 'Integration guide', 'Admin dashboard'],
  },
  {
    id: 'templates',
    title: 'Templates & Toolkits',
    category: 'product',
    description: 'Reusable templates for SRS, PoC reports, policy notes, M&E models, and other standard documents.',
    whoFor: ['UNDP projects', 'Government agencies', 'Partners'],
    typicalOutputs: ['Template library', 'Usage guide', 'Best practices'],
    engagementTimebox: 'Immediate access',
    requirements: ['Access to template library'],
    sampleDeliverables: ['Template files', 'Documentation', 'Examples'],
  },
  {
    id: 'reusable-modules',
    title: 'Reusable Modules',
    category: 'product',
    description: 'Pre-built modules for dashboards, feedback tools, analytics patterns, and common digital service components.',
    whoFor: ['UNDP projects', 'Government developers', 'Partners'],
    typicalOutputs: ['Module library', 'Documentation', 'Integration examples'],
    engagementTimebox: '1-2 weeks (integration)',
    requirements: ['Technical requirements', 'Integration environment'],
    sampleDeliverables: ['Module code', 'API documentation', 'Demo application'],
  },
];

