export interface Course {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  duration: string;
  format: 'Online' | 'Blended' | 'In-Person';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  startDate: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  learningObjectives: string[];
  modules: {
    title: string;
    description: string;
    duration: string;
  }[];
  prerequisites?: string[];
  whoShouldAttend: string[];
  instructor?: string;
  certificate?: boolean;
  registrationUrl?: string;
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'AI Fundamentals for Development',
    description: 'Introduction to AI concepts and applications in development contexts.',
    fullDescription: `This comprehensive course introduces participants to artificial intelligence concepts and their practical applications in development contexts. Designed for beginners, this course provides a solid foundation for understanding how AI can be leveraged to solve development challenges and improve service delivery.

Through a combination of theoretical learning and practical exercises, participants will explore AI fundamentals, machine learning basics, and real-world applications in government and development sectors.`,
    duration: '4 weeks',
    format: 'Online',
    level: 'Beginner',
    category: 'AI & Technology',
    startDate: '2025-02-01',
    status: 'upcoming',
    learningObjectives: [
      'Understand core AI concepts and terminology',
      'Identify AI applications in development contexts',
      'Learn basic machine learning principles',
      'Explore responsible AI practices',
      'Gain hands-on experience with AI tools',
      'Develop skills to evaluate AI solutions',
    ],
    modules: [
      {
        title: 'Introduction to AI',
        description: 'Overview of AI, machine learning, and their applications',
        duration: 'Week 1',
      },
      {
        title: 'AI in Development Contexts',
        description: 'Case studies and examples of AI in government and development',
        duration: 'Week 2',
      },
      {
        title: 'Practical AI Tools',
        description: 'Hands-on sessions with AI tools for productivity and problem-solving',
        duration: 'Week 3',
      },
      {
        title: 'Responsible AI & Next Steps',
        description: 'Ethics, governance, and planning AI initiatives',
        duration: 'Week 4',
      },
    ],
    prerequisites: [
      'Basic computer literacy',
      'Interest in technology and innovation',
      'No prior AI experience required',
    ],
    whoShouldAttend: [
      'Government officials',
      'UNDP project team members',
      'Development partner staff',
      'Anyone interested in AI basics',
    ],
    instructor: 'DAI AI Team',
    certificate: true,
  },
  {
    id: '2',
    title: 'Digital Service Design',
    description: 'Human-centered design principles for digital services.',
    fullDescription: `This intermediate-level course focuses on human-centered design principles for creating effective digital services. Participants will learn how to design services that truly meet user needs while ensuring accessibility, usability, and sustainability.

The course covers the entire service design lifecycle from research and ideation to prototyping and testing. Through practical exercises and real-world case studies, participants will develop skills to create user-friendly digital services.`,
    duration: '6 weeks',
    format: 'Blended',
    level: 'Intermediate',
    category: 'Service Design',
    startDate: '2025-03-15',
    status: 'upcoming',
    learningObjectives: [
      'Master human-centered design principles',
      'Conduct user research and create personas',
      'Design user journeys and service blueprints',
      'Create and test prototypes',
      'Apply accessibility standards',
      'Plan for service sustainability and scaling',
    ],
    modules: [
      {
        title: 'Design Thinking Fundamentals',
        description: 'Introduction to design thinking and human-centered design',
        duration: 'Week 1',
      },
      {
        title: 'User Research & Personas',
        description: 'Methods for understanding users and their needs',
        duration: 'Week 2',
      },
      {
        title: 'Journey Mapping & Service Blueprints',
        description: 'Visualizing user journeys and service touchpoints',
        duration: 'Week 3',
      },
      {
        title: 'Prototyping & Testing',
        description: 'Creating prototypes and conducting usability testing',
        duration: 'Week 4',
      },
      {
        title: 'Accessibility & Inclusive Design',
        description: 'Designing for all users, including those with disabilities',
        duration: 'Week 5',
      },
      {
        title: 'Implementation & Scaling',
        description: 'Planning for launch and sustainable service delivery',
        duration: 'Week 6',
      },
    ],
    prerequisites: [
      'Basic understanding of digital services',
      'Experience with user-facing projects preferred',
      'Willingness to engage in hands-on design activities',
    ],
    whoShouldAttend: [
      'Service designers',
      'Product managers',
      'Government service delivery teams',
      'Digital transformation practitioners',
    ],
    instructor: 'DAI Design Team',
    certificate: true,
  },
  {
    id: '3',
    title: 'Data Governance & DPI',
    description: 'Framework and practices for data governance and Digital Public Infrastructure.',
    fullDescription: `This advanced course provides comprehensive training on data governance frameworks and Digital Public Infrastructure (DPI) principles. Participants will learn how to establish robust data governance structures and understand the components of effective DPI systems.

The course combines theoretical frameworks with practical implementation strategies, drawing on international best practices and local context. Participants will develop skills to assess, design, and implement data governance and DPI solutions.`,
    duration: '3 weeks',
    format: 'Online',
    level: 'Advanced',
    category: 'Governance',
    startDate: '2025-01-20',
    status: 'upcoming',
    learningObjectives: [
      'Understand data governance frameworks and principles',
      'Learn DPI components and architecture',
      'Develop data governance policies and procedures',
      'Assess existing DPI systems',
      'Design data sharing and interoperability frameworks',
      'Implement privacy and security measures',
    ],
    modules: [
      {
        title: 'Data Governance Foundations',
        description: 'Principles, frameworks, and best practices for data governance',
        duration: 'Week 1',
      },
      {
        title: 'Digital Public Infrastructure',
        description: 'DPI components, architecture, and implementation strategies',
        duration: 'Week 2',
      },
      {
        title: 'Implementation & Assessment',
        description: 'Practical approaches to implementing and assessing DPI systems',
        duration: 'Week 3',
      },
    ],
    prerequisites: [
      'Understanding of data management concepts',
      'Familiarity with digital systems',
      'Experience with policy or technical implementation',
    ],
    whoShouldAttend: [
      'Data governance officers',
      'IT policy makers',
      'DPI architects and designers',
      'Government digital transformation leaders',
    ],
    instructor: 'DAI Governance Team',
    certificate: true,
  },
];

