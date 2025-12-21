export interface Program {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  type: 'Bootcamp' | 'Masterclass' | 'Workshop Series';
  duration: string;
  nextCohort: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  schedule: string[];
  learningOutcomes: string[];
  curriculum: {
    session: string;
    topic: string;
    duration: string;
  }[];
  whoShouldAttend: string[];
  applicationProcess: string[];
  cost?: string;
  registrationUrl?: string;
}

export const programs: Program[] = [
  {
    id: '1',
    title: 'Digital Transformation Bootcamp',
    description: 'Intensive 2-week bootcamp for government officials on digital transformation.',
    fullDescription: `An intensive, immersive bootcamp designed specifically for government officials leading digital transformation initiatives. This program provides comprehensive training on digital transformation strategies, implementation approaches, and change management.

Over two intensive weeks, participants will engage in hands-on exercises, case studies, and collaborative projects. The bootcamp combines theoretical knowledge with practical application, ensuring participants can immediately apply learnings to their work contexts.`,
    type: 'Bootcamp',
    duration: '2 weeks',
    nextCohort: '2025-04-01',
    status: 'upcoming',
    schedule: [
      'Week 1: Monday-Friday, 9:00 AM - 5:00 PM',
      'Week 2: Monday-Friday, 9:00 AM - 5:00 PM',
      'Includes evening networking sessions',
    ],
    learningOutcomes: [
      'Develop comprehensive digital transformation strategies',
      'Master change management techniques',
      'Create implementation roadmaps',
      'Build stakeholder engagement plans',
      'Understand digital service design principles',
      'Learn from successful transformation case studies',
    ],
    curriculum: [
      {
        session: 'Day 1-2',
        topic: 'Digital Transformation Foundations',
        duration: '2 days',
      },
      {
        session: 'Day 3-4',
        topic: 'Strategy Development & Planning',
        duration: '2 days',
      },
      {
        session: 'Day 5-7',
        topic: 'Implementation & Change Management',
        duration: '3 days',
      },
      {
        session: 'Day 8-9',
        topic: 'Service Design & User Experience',
        duration: '2 days',
      },
      {
        session: 'Day 10',
        topic: 'Capstone Project Presentations',
        duration: '1 day',
      },
    ],
    whoShouldAttend: [
      'Senior government officials',
      'Digital transformation leads',
      'IT directors and managers',
      'Policy makers',
    ],
    applicationProcess: [
      'Submit application form',
      'Brief statement of interest',
      'Approval from supervisor',
      'Confirmation of participation',
    ],
  },
  {
    id: '2',
    title: 'AI Masterclass Series',
    description: 'Advanced masterclass series on AI implementation and responsible AI practices.',
    fullDescription: `An advanced masterclass series for professionals ready to implement AI solutions in their organizations. This program goes beyond fundamentals to explore advanced AI topics, implementation strategies, and responsible AI practices.

The series consists of 8 intensive sessions covering AI strategy, technical implementation, ethics, governance, and scaling. Each session includes expert presentations, case studies, and interactive discussions.`,
    type: 'Masterclass',
    duration: '8 sessions',
    nextCohort: '2025-03-01',
    status: 'upcoming',
    schedule: [
      'Sessions held weekly on Fridays',
      'Time: 2:00 PM - 5:00 PM',
      'Duration: 8 weeks',
    ],
    learningOutcomes: [
      'Develop AI implementation strategies',
      'Understand advanced AI technologies',
      'Implement responsible AI frameworks',
      'Navigate AI governance and compliance',
      'Scale AI solutions effectively',
      'Build AI teams and capabilities',
    ],
    curriculum: [
      {
        session: 'Session 1',
        topic: 'AI Strategy & Roadmap Development',
        duration: '3 hours',
      },
      {
        session: 'Session 2',
        topic: 'Advanced Machine Learning Applications',
        duration: '3 hours',
      },
      {
        session: 'Session 3',
        topic: 'Natural Language Processing',
        duration: '3 hours',
      },
      {
        session: 'Session 4',
        topic: 'Computer Vision & Image Processing',
        duration: '3 hours',
      },
      {
        session: 'Session 5',
        topic: 'Responsible AI Frameworks',
        duration: '3 hours',
      },
      {
        session: 'Session 6',
        topic: 'AI Governance & Compliance',
        duration: '3 hours',
      },
      {
        session: 'Session 7',
        topic: 'Scaling AI Solutions',
        duration: '3 hours',
      },
      {
        session: 'Session 8',
        topic: 'Capstone Presentations & Networking',
        duration: '3 hours',
      },
    ],
    whoShouldAttend: [
      'AI practitioners and implementers',
      'Technology leaders',
      'Data scientists',
      'Policy makers working on AI',
    ],
    applicationProcess: [
      'Submit application with AI project proposal',
      'Interview with program coordinators',
      'Confirmation of participation',
    ],
  },
];

