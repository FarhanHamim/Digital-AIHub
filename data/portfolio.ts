export interface PortfolioItem {
  id: string;
  name: string;
  tag: string;
  status: 'Prototype' | 'Scaling' | 'Production' | 'Research';
  description: string;
  technologies?: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    name: 'TULI / LIVA',
    tag: 'AI Virtual Assistant',
    status: 'Scaling',
    description: 'AI-powered virtual assistant for public-facing use and service delivery. Natural language processing capabilities for citizen engagement.',
    technologies: ['Python', 'NLP', 'Machine Learning'],
    githubUrl: 'https://github.com/undp-bangladesh/tuli-liva-demo',
    demoUrl: 'https://demo-tuli.undp-bd.org',
  },
  {
    id: '2',
    name: 'Misinformation Pre-bunking Tool',
    tag: 'AI Safety',
    status: 'Prototype',
    description: 'AI-assisted tool to counter misinformation. Proactive approach to identifying and addressing false information before it spreads.',
    technologies: ['AI', 'NLP', 'Fact-checking'],
    githubUrl: 'https://github.com/undp-bangladesh/misinformation-tool-demo',
    demoUrl: 'https://demo-factcheck.undp-bd.org',
  },
  {
    id: '3',
    name: 'Digital Service Delivery Platform',
    tag: 'Digital Infrastructure',
    status: 'Production',
    description: 'Scalable platform for delivering digital services to citizens. Built with interoperability and scalability in mind.',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL'],
    githubUrl: 'https://github.com/undp-bangladesh/service-platform-demo',
    demoUrl: 'https://demo-services.undp-bd.org',
  },
  {
    id: '4',
    name: 'Data Analytics Dashboard',
    tag: 'Data Visualization',
    status: 'Production',
    description: 'Real-time dashboard for monitoring and analyzing development program metrics. Interactive visualizations and reporting tools.',
    technologies: ['React', 'D3.js', 'Python'],
    githubUrl: 'https://github.com/undp-bangladesh/analytics-dashboard-demo',
    demoUrl: 'https://demo-analytics.undp-bd.org',
  },
  {
    id: '5',
    name: 'Mobile Health Application',
    tag: 'Digital Health',
    status: 'Scaling',
    description: 'Mobile application for healthcare service delivery in rural areas. Offline-first design for low connectivity environments.',
    technologies: ['React Native', 'PWA', 'Offline Storage'],
    githubUrl: 'https://github.com/undp-bangladesh/health-app-demo',
    demoUrl: 'https://demo-health.undp-bd.org',
  },
  {
    id: '6',
    name: 'Blockchain Identity System',
    tag: 'Digital Identity',
    status: 'Research',
    description: 'Research project exploring blockchain-based digital identity solutions. Focus on privacy and user control.',
    technologies: ['Blockchain', 'Cryptography', 'Smart Contracts'],
    githubUrl: 'https://github.com/undp-bangladesh/blockchain-identity-demo',
    demoUrl: 'https://demo-identity.undp-bd.org',
  },
];

