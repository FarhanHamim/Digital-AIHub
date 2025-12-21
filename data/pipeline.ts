export interface PipelineIdea {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  stage: 'submitted' | 'review' | 'selected' | 'pilot' | 'scaled';
  submittedBy: string;
  submittedDate: string;
  category: string;
  collaborators: number;
  problemStatement: string;
  proposedSolution: string;
  expectedImpact: string[];
  targetUsers: string[];
  technicalRequirements?: string[];
  timeline?: string;
  resourcesNeeded?: string[];
  currentProgress?: string;
  nextSteps?: string[];
  relatedProjects?: string[];
}

export const pipelineIdeas: PipelineIdea[] = [
  {
    id: '1',
    title: 'AI-Powered Citizen Feedback System',
    description: 'Automated system for collecting and analyzing citizen feedback using AI sentiment analysis.',
    fullDescription: `An innovative AI-powered system designed to automatically collect, process, and analyze citizen feedback across multiple channels. This system leverages natural language processing and sentiment analysis to provide real-time insights into citizen satisfaction and identify areas for service improvement.

The system integrates with existing government service delivery platforms and social media channels to capture feedback, then uses AI to categorize, analyze sentiment, and generate actionable insights for service improvement teams.`,
    stage: 'review',
    submittedBy: 'UNDP Project Team',
    submittedDate: '2024-12-01',
    category: 'AI & Automation',
    collaborators: 3,
    problemStatement: 'Government agencies struggle to efficiently collect, process, and act on citizen feedback from multiple channels. Manual analysis is time-consuming and often misses critical insights.',
    proposedSolution: 'An AI-powered platform that automatically collects feedback from multiple sources (websites, mobile apps, social media, call centers), uses NLP and sentiment analysis to categorize and analyze feedback, and provides dashboards with actionable insights for service improvement teams.',
    expectedImpact: [
      'Improved citizen satisfaction through faster response to feedback',
      'Data-driven decision making for service improvements',
      'Reduced manual effort in feedback processing',
      'Better understanding of citizen needs and pain points',
      'Increased transparency and accountability',
    ],
    targetUsers: [
      'Government service delivery teams',
      'Citizen service centers',
      'Policy makers',
      'Quality assurance teams',
    ],
    technicalRequirements: [
      'NLP and sentiment analysis capabilities',
      'Integration with multiple data sources',
      'Real-time processing infrastructure',
      'Dashboard and visualization tools',
      'Multi-language support (Bengali, English)',
    ],
    timeline: '6-8 months for pilot implementation',
    resourcesNeeded: [
      'AI/ML development team',
      'Data integration specialists',
      'User experience designers',
      'Subject matter experts',
    ],
    currentProgress: 'Under initial review by DAI technical team. Preliminary feasibility assessment completed.',
    nextSteps: [
      'Detailed technical assessment',
      'Stakeholder consultation',
      'Pilot design and planning',
      'Resource allocation',
    ],
  },
  {
    id: '2',
    title: 'Digital Identity Verification Platform',
    description: 'Secure platform for digital identity verification across government services.',
    fullDescription: `A comprehensive digital identity verification platform that enables secure, privacy-preserving identity verification across multiple government services. The platform uses advanced cryptography and blockchain principles to ensure user privacy while providing reliable identity verification.

This solution addresses the challenge of identity verification across different government services, reducing duplication and improving security while maintaining citizen privacy and control over personal data.`,
    stage: 'selected',
    submittedBy: 'Government Partner',
    submittedDate: '2024-11-15',
    category: 'Digital Infrastructure',
    collaborators: 5,
    problemStatement: 'Citizens must repeatedly verify their identity for different government services, leading to inefficiency, data duplication, and privacy concerns. Current systems lack interoperability.',
    proposedSolution: 'A decentralized identity verification platform that allows citizens to verify their identity once and reuse verified credentials across multiple government services, with full privacy control and consent management.',
    expectedImpact: [
      'Reduced identity verification time for citizens',
      'Improved service delivery efficiency',
      'Enhanced privacy and data protection',
      'Reduced identity fraud',
      'Better interoperability across services',
    ],
    targetUsers: [
      'All citizens accessing government services',
      'Government service providers',
      'Identity management authorities',
      'Service delivery agencies',
    ],
    technicalRequirements: [
      'Blockchain or distributed ledger technology',
      'Cryptographic identity protocols',
      'Privacy-preserving verification mechanisms',
      'Integration APIs for service providers',
      'Mobile and web applications',
    ],
    timeline: '12-18 months for full implementation',
    resourcesNeeded: [
      'Blockchain/identity specialists',
      'Security and cryptography experts',
      'Integration developers',
      'Legal and policy advisors',
    ],
    currentProgress: 'Selected for pilot phase. Technical architecture design in progress. Partnership discussions ongoing.',
    nextSteps: [
      'Complete technical architecture',
      'Pilot partner identification',
      'Security and privacy audit',
      'Pilot implementation planning',
    ],
    relatedProjects: ['National ID Integration', 'Digital Service Platform'],
  },
  {
    id: '3',
    title: 'Climate Data Analytics Dashboard',
    description: 'Real-time dashboard for climate data visualization and policy decision support.',
    fullDescription: `An advanced data analytics and visualization platform that aggregates climate data from multiple sources to provide real-time insights for policy makers, researchers, and the public. The dashboard enables data-driven decision making for climate adaptation and mitigation strategies.

The platform integrates data from meteorological services, satellite imagery, ground sensors, and research institutions to create comprehensive climate intelligence for Bangladesh.`,
    stage: 'pilot',
    submittedBy: 'Academia Partner',
    submittedDate: '2024-10-20',
    category: 'Data & Analytics',
    collaborators: 8,
    problemStatement: 'Climate data is scattered across multiple sources and formats, making it difficult for policy makers to access timely, comprehensive information for decision making. Lack of integrated visualization hinders understanding of climate trends and impacts.',
    proposedSolution: 'A unified climate data platform that aggregates data from multiple sources, provides real-time analytics, interactive visualizations, and predictive modeling capabilities for climate-related decision making.',
    expectedImpact: [
      'Improved climate policy decision making',
      'Better understanding of climate trends and impacts',
      'Enhanced disaster preparedness',
      'Support for climate adaptation planning',
      'Increased public awareness and engagement',
    ],
    targetUsers: [
      'Climate policy makers',
      'Disaster management agencies',
      'Research institutions',
      'Agricultural planning departments',
      'General public',
    ],
    technicalRequirements: [
      'Data integration and ETL capabilities',
      'Real-time data processing',
      'Advanced visualization tools',
      'Machine learning for predictive modeling',
      'API for data access',
    ],
    timeline: 'Pilot phase: 6 months, Full implementation: 18 months',
    resourcesNeeded: [
      'Data scientists and analysts',
      'Climate domain experts',
      'Visualization specialists',
      'Data infrastructure team',
    ],
    currentProgress: 'Pilot phase active. Data integration from 3 major sources completed. Dashboard prototype deployed for testing.',
    nextSteps: [
      'Expand data source integrations',
      'User testing and feedback collection',
      'Advanced analytics features',
      'Public access portal development',
    ],
    relatedProjects: ['Climate Adaptation Initiative', 'Disaster Risk Reduction Platform'],
  },
];

