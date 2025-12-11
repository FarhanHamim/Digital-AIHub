export interface Event {
  id: string;
  title: string;
  date: string;
  type: 'Workshop' | 'Training' | 'FGD' | 'Clinic' | 'Conference' | 'Webinar';
  description: string;
  location?: string;
  status: 'Upcoming' | 'Ongoing' | 'Past';
  registrationUrl?: string;
}

export const events: Event[] = [
  {
    id: '1',
    title: 'AI Awareness & Capacity Building Session',
    type: 'Training',
    date: '2024-12-15',
    description: 'Practical AI tools for office productivity. Hands-on training on using AI tools for daily work tasks and improving efficiency.',
    location: 'UNDP Bangladesh Office',
    status: 'Upcoming',
    registrationUrl: '#',
  },
  {
    id: '2',
    title: 'FGD on Policy & Change Management',
    type: 'FGD',
    date: '2024-11-20',
    description: 'Focus group discussion on policy frameworks and change management strategies for digital transformation.',
    location: 'Rajshahi',
    status: 'Past',
  },
  {
    id: '3',
    title: 'AI Adoption Clinic',
    type: 'Clinic',
    date: '2024-12-05',
    description: 'Hands-on support for project teams. One-on-one consultations for AI adoption challenges and solutions.',
    location: 'Virtual',
    status: 'Upcoming',
    registrationUrl: '#',
  },
  {
    id: '4',
    title: 'Responsible AI Workshop',
    type: 'Workshop',
    date: '2024-11-10',
    description: 'Deep dive into responsible AI practices, ethics, and implementation frameworks.',
    location: 'Dhaka',
    status: 'Past',
  },
  {
    id: '5',
    title: 'DPI Mapping Training',
    type: 'Training',
    date: '2024-12-20',
    description: 'Training session on digital public infrastructure mapping methodologies and tools.',
    location: 'UNDP Bangladesh Office',
    status: 'Upcoming',
    registrationUrl: '#',
  },
  {
    id: '6',
    title: 'Digital Innovation Summit',
    type: 'Conference',
    date: '2025-01-15',
    description: 'Annual summit showcasing digital innovations and fostering collaboration across sectors.',
    location: 'Dhaka',
    status: 'Upcoming',
    registrationUrl: '#',
  },
  {
    id: '7',
    title: 'Webinar: Scaling Digital Solutions',
    type: 'Webinar',
    date: '2024-11-05',
    description: 'Online session on strategies for scaling digital solutions and achieving sustainable impact.',
    location: 'Virtual',
    status: 'Past',
  },
];

