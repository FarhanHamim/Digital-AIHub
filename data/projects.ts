export interface Project {
  id: string;
  title: string;
  partner: string;
  status: 'Ongoing' | 'Completed' | 'Planning';
  description: string;
  details: string[];
  imageUrl?: string;
  startDate?: string;
  endDate?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'LGI Digital Transformation',
    partner: 'Local Government Institutions',
    status: 'Ongoing',
    description: 'Comprehensive digital transformation initiative for local government institutions.',
    details: [
      'Research on Policy & Change Management',
      'Integration with BIDA OSS (One Stop Shop)',
      'Capacity building for local government officials',
      'Digital service delivery framework development',
    ],
    startDate: '2024-01-15',
  },
  {
    id: '2',
    title: 'DNCC Innovation Lab',
    partner: 'Dhaka North City Corporation',
    status: 'Ongoing',
    description: 'Joint experimentation to scale urban digital innovations.',
    details: [
      'Urban innovation pilot projects',
      'Smart city solutions testing',
      'Citizen engagement platforms',
      'Data-driven urban planning tools',
    ],
    startDate: '2024-03-01',
  },
  {
    id: '3',
    title: 'DGHS Vaccine Management',
    partner: 'Directorate General of Health Services',
    status: 'Planning',
    description: 'Exploration to provide technical support to the a2i team for vaccine management systems.',
    details: [
      'Vaccine distribution tracking',
      'Inventory management system',
      'Integration with national health database',
      'Mobile application for health workers',
    ],
    startDate: '2024-06-01',
  },
  {
    id: '4',
    title: 'Village Court Digital Mapping',
    partner: 'ISPAT & PTIB',
    status: 'Completed',
    description: 'Needs assessment completed with ISPAT and PTIB for digital mapping of village court systems.',
    details: [
      'Comprehensive needs assessment',
      'Digital mapping of court locations',
      'Case management system design',
      'Stakeholder engagement workshops',
    ],
    startDate: '2023-09-01',
    endDate: '2024-02-28',
  },
  {
    id: '5',
    title: 'Climate Data Platform',
    partner: 'Ministry of Environment',
    status: 'Ongoing',
    description: 'Development of a centralized platform for climate data collection and analysis.',
    details: [
      'Data collection infrastructure',
      'Real-time monitoring dashboards',
      'Climate risk assessment tools',
      'Policy decision support system',
    ],
    startDate: '2024-04-15',
  },
];

