export interface RoadmapItem {
  year: string;
  phase: string;
  initiatives: string[];
}

export const roadmap: RoadmapItem[] = [
  {
    year: '2025',
    phase: 'Initiation',
    initiatives: [
      'Scale AI readiness assessments across programs',
      'Expand Pre-bunking tool to additional regions',
      'Establish strategic partnerships with tech organizations',
      'Launch comprehensive capacity building program',
    ],
  },
  {
    year: '2026',
    phase: 'Implementation',
    initiatives: [
      'Deepen strategic partnerships',
      'Develop Hub sustainability strategy',
      'Scale successful pilot projects',
      'Expand expert pool and knowledge base',
    ],
  },
  {
    year: '2027',
    phase: 'Institutionalization',
    initiatives: [
      'Full embedding of digital practices across UNDP',
      'Self-sustaining Hub operations',
      'Knowledge transfer to national partners',
      'Establishment of regional best practices',
    ],
  },
];

