export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'Core Team' | 'Project Representative' | 'Expert Pool';
  department?: string;
  expertise?: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Strategic Lead',
    role: 'Hub Strategic Lead',
    category: 'Core Team',
    expertise: ['Strategic Planning', 'Digital Transformation'],
  },
  {
    id: '2',
    name: 'Operational Lead',
    role: 'Hub Operational Lead',
    category: 'Core Team',
    expertise: ['Operations', 'Project Management'],
  },
  {
    id: '3',
    name: 'Technical Advisor',
    role: 'Senior Technical Advisor',
    category: 'Core Team',
    expertise: ['AI/ML', 'System Architecture'],
  },
  {
    id: '4',
    name: 'Project A Representative',
    role: 'Digital Hub Liaison',
    category: 'Project Representative',
    department: 'Governance Program',
  },
  {
    id: '5',
    name: 'Project B Representative',
    role: 'Digital Hub Liaison',
    category: 'Project Representative',
    department: 'Climate Program',
  },
  {
    id: '6',
    name: 'Project C Representative',
    role: 'Digital Hub Liaison',
    category: 'Project Representative',
    department: 'Health Program',
  },
  {
    id: '7',
    name: 'AI Ethics Expert',
    role: 'External Consultant',
    category: 'Expert Pool',
    expertise: ['AI Ethics', 'Responsible AI'],
  },
  {
    id: '8',
    name: 'DPI Specialist',
    role: 'External Consultant',
    category: 'Expert Pool',
    expertise: ['Digital Public Infrastructure', 'Policy'],
  },
];

