export interface StrategicFocus {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const strategicFocusAreas: StrategicFocus[] = [
  {
    id: '1',
    title: 'Capacity Building',
    description: 'Structured training and hands-on labs to build digital capabilities across teams and partners.',
    icon: 'GraduationCap',
  },
  {
    id: '2',
    title: 'Fostering Collaboration',
    description: 'Cross-portfolio synergy and partnerships to maximize impact and avoid duplication.',
    icon: 'Users',
  },
  {
    id: '3',
    title: 'Technical Guidance',
    description: 'Advisory on responsible AI and readiness assessments to ensure ethical and effective implementation.',
    icon: 'Lightbulb',
  },
  {
    id: '4',
    title: 'Digital Advocacy',
    description: 'Promoting inclusive and transparent digital ecosystems that serve all citizens equitably.',
    icon: 'Megaphone',
  },
];

