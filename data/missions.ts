export interface Mission {
  id: string;
  title: string;
  location?: string;
  objective: string;
  partners: string[];
  startDate: string;
  endDate?: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  registrationUrl?: string;
  contactEmail?: string;
}

export const missions: Mission[] = [
  {
    id: '1',
    title: 'Digital Transformation Assessment Mission',
    location: 'Rajshahi Division',
    objective: 'Comprehensive assessment of digital readiness and transformation opportunities in local government institutions.',
    partners: ['Local Government Division', 'Rajshahi City Corporation'],
    startDate: '2025-01-15',
    endDate: '2025-01-20',
    status: 'upcoming',
    registrationUrl: '#',
    contactEmail: 'info.bd@undp.org',
  },
  {
    id: '2',
    title: 'AI Adoption Clinic - Chittagong',
    location: 'Chittagong',
    objective: 'Hands-on support clinic for government agencies exploring AI solutions.',
    partners: ['Chittagong City Corporation', 'Divisional Administration'],
    startDate: '2025-02-10',
    endDate: '2025-02-12',
    status: 'upcoming',
    registrationUrl: '#',
  },
  {
    id: '3',
    title: 'DPI Mapping Workshop',
    location: 'Sylhet',
    objective: 'Workshop on Digital Public Infrastructure mapping for development partners.',
    partners: ['UNDP Projects', 'Development Partners'],
    startDate: '2025-03-05',
    status: 'upcoming',
  },
];

