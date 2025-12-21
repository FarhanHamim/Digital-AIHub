export interface Achievement {
  id: string;
  type: 'award' | 'milestone' | 'publication' | 'impact';
  title: string;
  description: string;
  date: string;
  category?: string;
  link?: string;
  imageUrl?: string;
}

export const achievements: Achievement[] = [
  {
    id: '1',
    type: 'milestone',
    title: '100+ Initiatives Supported',
    description: 'Successfully supported over 100 digital innovation initiatives across government and UNDP projects.',
    date: '2024-12-01',
    category: 'Impact',
  },
  {
    id: '2',
    type: 'milestone',
    title: '50+ Ministries & LGIs Supported',
    description: 'Extended technical support to more than 50 ministries and local government institutions.',
    date: '2024-11-15',
    category: 'Reach',
  },
  {
    id: '3',
    type: 'milestone',
    title: '30+ AI Pilots Launched',
    description: 'Facilitated the launch of over 30 AI proof-of-concept projects and pilots.',
    date: '2024-10-20',
    category: 'Innovation',
  },
  {
    id: '4',
    type: 'milestone',
    title: '500+ Training Participants',
    description: 'Delivered capacity building programs reaching over 500 government officials and UNDP staff.',
    date: '2024-09-30',
    category: 'Capacity Building',
  },
  {
    id: '5',
    type: 'award',
    title: 'Digital Innovation Excellence Award',
    description: 'Recognized for outstanding contribution to digital transformation in Bangladesh.',
    date: '2024-08-15',
    category: 'Recognition',
  },
  {
    id: '6',
    type: 'publication',
    title: 'Responsible AI Framework for Development',
    description: 'Published comprehensive framework for implementing responsible AI in development contexts.',
    date: '2024-07-10',
    category: 'Knowledge',
    link: '#',
  },
  {
    id: '7',
    type: 'impact',
    title: 'LGI Digital Transformation Impact',
    description: 'Enabled digital transformation across 20+ local government institutions, improving service delivery efficiency by 40%.',
    date: '2024-06-01',
    category: 'Impact',
  },
  {
    id: '8',
    type: 'publication',
    title: 'DPI Mapping Methodology Guide',
    description: 'Developed and published methodology for mapping Digital Public Infrastructure in Bangladesh.',
    date: '2024-05-15',
    category: 'Knowledge',
    link: '#',
  },
];

export const metrics = {
  initiatives: 100,
  ministries: 50,
  pilots: 30,
  trainings: 500,
  partners: 25,
  publications: 12,
};

