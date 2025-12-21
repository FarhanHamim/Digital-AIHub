export interface Partner {
  id: string;
  name: string;
  category: 'undp-internal' | 'dp-ingo' | 'government' | 'industry' | 'academia';
  logo?: string;
  description: string;
  collaborationTypes: string[];
  website?: string;
}

export const partners: Partner[] = [
  {
    id: '1',
    name: 'a2i (Aspire to Innovate)',
    category: 'government',
    description: 'Strategic partnership for digital transformation initiatives and innovation labs.',
    collaborationTypes: ['Joint pilots', 'Capacity building', 'Policy development'],
  },
  {
    id: '2',
    name: 'BIDA (Bangladesh Investment Development Authority)',
    category: 'government',
    description: 'Collaboration on digital service delivery and OSS integration.',
    collaborationTypes: ['System integration', 'Service design'],
  },
  {
    id: '3',
    name: 'DNCC (Dhaka North City Corporation)',
    category: 'government',
    description: 'Joint innovation lab for urban digital solutions.',
    collaborationTypes: ['Innovation lab', 'Pilot projects'],
  },
  {
    id: '4',
    name: 'DGHS (Directorate General of Health Services)',
    category: 'government',
    description: 'Technical support for health information systems.',
    collaborationTypes: ['System design', 'Technical advisory'],
  },
  {
    id: '5',
    name: 'UNDP Global Innovation Team',
    category: 'undp-internal',
    description: 'Global collaboration on innovation methodologies and best practices.',
    collaborationTypes: ['Knowledge exchange', 'Methodology development'],
  },
  {
    id: '6',
    name: 'BRAC',
    category: 'dp-ingo',
    description: 'Partnership on digital solutions for development programs.',
    collaborationTypes: ['Joint initiatives', 'Capacity building'],
  },
  {
    id: '7',
    name: 'Grameenphone',
    category: 'industry',
    description: 'Industry partnership for digital infrastructure and innovation.',
    collaborationTypes: ['Technology partnership', 'Innovation programs'],
  },
  {
    id: '8',
    name: 'BRAC University',
    category: 'academia',
    description: 'Research collaboration and talent exchange programs.',
    collaborationTypes: ['Research', 'Talent exchange', 'Knowledge programs'],
  },
];

export const collaborationModalities = [
  {
    type: 'MoU',
    description: 'Formal Memorandum of Understanding for long-term strategic partnerships.',
  },
  {
    type: 'Joint Pilots',
    description: 'Collaborative proof-of-concept and pilot project development.',
  },
  {
    type: 'Research',
    description: 'Joint research initiatives and knowledge production.',
  },
  {
    type: 'Capacity Building',
    description: 'Co-delivery of training programs and capacity development.',
  },
];

