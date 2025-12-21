export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'Announcement' | 'Event' | 'Blog' | 'Press Release';
  excerpt: string;
  content: string;
  author?: string;
  imageUrl?: string;
  tags?: string[];
}

export const newsItems: NewsItem[] = [
  {
    id: '1',
    title: 'DAI Launches New AI Capacity Building Program',
    date: '2024-12-10',
    category: 'Announcement',
    excerpt: 'New comprehensive program to build AI capabilities across government and UNDP projects.',
    content: `The UNDP Digital & AI Hub (DAI) is excited to announce the launch of a comprehensive AI Capacity Building Program designed to enhance AI capabilities across government agencies and UNDP projects in Bangladesh.

## Program Overview

This new initiative aims to bridge the gap between AI potential and practical implementation by providing structured learning pathways for government officials, UNDP project teams, and development partners.

## Key Components

### 1. Foundational Courses
- AI Fundamentals for Development
- Introduction to Machine Learning
- Data Science Basics
- Responsible AI Principles

### 2. Advanced Training
- AI Implementation Strategies
- Natural Language Processing for Public Services
- Computer Vision Applications
- AI Ethics and Governance

### 3. Hands-on Workshops
- Practical AI Tools for Office Productivity
- Building AI Prototypes
- AI Integration in Existing Systems
- AI Project Management

## Program Benefits

Participants will gain:
- Comprehensive understanding of AI technologies and applications
- Practical skills for implementing AI solutions
- Knowledge of responsible AI practices
- Access to DAI's AI toolkit and resources
- Networking opportunities with AI practitioners

## Registration

The program is open to:
- Government officials from ministries and agencies
- UNDP project team members
- Development partner staff
- Local government institution representatives

Registration opens on December 15, 2024. The first cohort will begin in January 2025.

## Contact

For more information or to express interest, please contact:
Email: info.bd@undp.org
Phone: +880 2 5566 7777

Visit our Learning page to explore course details and registration information.`,
    author: 'DAI Team',
    tags: ['AI', 'Capacity Building', 'Training', 'Education'],
  },
  {
    id: '2',
    title: 'Digital Transformation Summit 2024',
    date: '2024-11-25',
    category: 'Event',
    excerpt: 'Successful summit bringing together government, partners, and industry leaders.',
    content: `The Digital Transformation Summit 2024, organized by the UNDP Digital & AI Hub, successfully concluded on November 25, bringing together over 200 participants from government, development partners, industry, and academia.

## Summit Highlights

### Opening Session
The summit was inaugurated by senior government officials and UNDP representatives, emphasizing the critical role of digital transformation in achieving Bangladesh's development goals.

### Keynote Presentations
- "Digital Bangladesh 2041: Vision and Progress" by Ministry of ICT
- "AI for Development: Opportunities and Challenges" by DAI Director
- "Public-Private Partnerships in Digital Innovation" by Industry Leaders

### Panel Discussions
Three engaging panel discussions covered:
1. **Digital Public Infrastructure**: Building blocks for digital transformation
2. **Responsible AI Adoption**: Ethical frameworks and best practices
3. **Scaling Digital Solutions**: From pilot to production

### Innovation Showcase
The summit featured an innovation showcase where 15 projects demonstrated their digital solutions:
- AI-powered citizen services
- Data analytics platforms
- Mobile health applications
- Digital identity systems
- Climate data platforms

### Networking Sessions
Participants had opportunities to network and explore collaboration opportunities during dedicated networking breaks and a closing reception.

## Key Outcomes

1. **Partnerships Formed**: 8 new partnership agreements signed
2. **Knowledge Exchange**: 20+ presentations and case studies shared
3. **Innovation Recognition**: 5 projects recognized for innovation excellence
4. **Commitment to Collaboration**: Strong commitment from all sectors to work together

## Participant Feedback

"The summit provided valuable insights into digital transformation strategies and practical implementation approaches." - Government Official

"Excellent platform for networking and exploring collaboration opportunities." - Development Partner Representative

## Next Steps

Based on summit discussions, DAI will:
- Facilitate follow-up meetings with interested partners
- Develop action plans for identified collaboration areas
- Organize focused workshops on specific topics
- Publish summit proceedings and recommendations

## Resources

- Summit presentations available on the Learning page
- Photo gallery coming soon
- Video recordings will be shared with registered participants

## Save the Date

Digital Transformation Summit 2025 is scheduled for November 2025. Stay tuned for updates!

For more information about DAI events and activities, visit our Media & Events page.`,
    author: 'DAI Communications Team',
    tags: ['Summit', 'Digital Transformation', 'Networking', 'Innovation'],
  },
];

