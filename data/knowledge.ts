export interface KnowledgeItem {
  id: string;
  title: string;
  type: 'PDF' | 'Guide' | 'Framework' | 'Report' | 'Tool' | 'Guidelines';
  category: 'AI Tools' | 'Frameworks' | 'Guidelines' | 'Reports';
  description: string;
  downloadUrl?: string;
  viewUrl?: string;
}

export const knowledgeItems: KnowledgeItem[] = [
  {
    id: '1',
    title: 'Responsible AI Framework',
    type: 'Framework',
    category: 'Frameworks',
    description: 'Guidelines for conducting risk-based evaluations on bias, privacy, and legality. Comprehensive framework for implementing responsible AI practices across digital initiatives.',
    downloadUrl: '#',
    viewUrl: '#',
  },
  {
    id: '2',
    title: 'DPI Mapping Guide',
    type: 'Guide',
    category: 'Guidelines',
    description: 'Methodology to map and interpret national digital public infrastructure. Step-by-step guide for assessing and documenting DPI components.',
    downloadUrl: '#',
    viewUrl: '#',
  },
  {
    id: '3',
    title: 'AI Readiness Assessment Tool',
    type: 'Tool',
    category: 'AI Tools',
    description: 'Interactive tool for evaluating organizational readiness for AI adoption. Includes assessment frameworks and scoring mechanisms.',
    downloadUrl: '#',
    viewUrl: '#',
  },
  {
    id: '4',
    title: 'Digital Transformation Best Practices',
    type: 'Report',
    category: 'Reports',
    description: 'Comprehensive report on digital transformation strategies, case studies, and lessons learned from UNDP initiatives.',
    downloadUrl: '#',
    viewUrl: '#',
  },
  {
    id: '5',
    title: 'Data Privacy Guidelines',
    type: 'Guidelines',
    category: 'Guidelines',
    description: 'Guidelines for ensuring data privacy and protection in digital projects. Compliance requirements and implementation strategies.',
    downloadUrl: '#',
    viewUrl: '#',
  },
  {
    id: '6',
    title: 'Interoperability Standards',
    type: 'Framework',
    category: 'Frameworks',
    description: 'Technical standards and protocols for ensuring interoperability between digital systems and platforms.',
    downloadUrl: '#',
    viewUrl: '#',
  },
  {
    id: '7',
    title: 'AI Ethics Checklist',
    type: 'Tool',
    category: 'AI Tools',
    description: 'Practical checklist for evaluating ethical considerations in AI projects. Covers fairness, transparency, and accountability.',
    downloadUrl: '#',
    viewUrl: '#',
  },
  {
    id: '8',
    title: 'Digital Public Infrastructure Report 2024',
    type: 'Report',
    category: 'Reports',
    description: 'Annual report on the state of digital public infrastructure in Bangladesh. Trends, challenges, and opportunities.',
    downloadUrl: '#',
    viewUrl: '#',
  },
];

