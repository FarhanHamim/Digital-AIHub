// Script to generate demo PDF files
const fs = require('fs');
const path = require('path');

// Create demo-files directory if it doesn't exist
const demoDir = path.join(process.cwd(), 'public', 'demo-files');
if (!fs.existsSync(demoDir)) {
  fs.mkdirSync(demoDir, { recursive: true });
}

// Simple PDF content generator (creates minimal valid PDFs)
function createSimplePDF(filename, title, content) {
  const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 <<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica-Bold
>>
/F2 <<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
>>
>>
>>
endobj
4 0 obj
<<
/Length ${content.length + 200}
>>
stream
BT
/F1 24 Tf
100 700 Td
(${title}) Tj
0 -30 Td
/F2 12 Tf
${content.split('\n').map((line, i) => `(${line}) Tj 0 -20 Td`).join('\n')}
ET
endstream
endobj
xref
0 5
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000300 00000 n
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
${500 + content.length}
%%EOF`;

  fs.writeFileSync(path.join(demoDir, filename), pdfContent);
  console.log(`Created: ${filename}`);
}

// Generate PDFs with relevant content
const pdfs = [
  {
    filename: 'responsible-ai-framework.pdf',
    title: 'Responsible AI Framework',
    content: `UNDP Digital & AI Hub - Bangladesh

RESPONSIBLE AI FRAMEWORK

Overview
This framework provides guidelines for developing and deploying
AI systems that are ethical, transparent, and aligned with
sustainable development goals.

Key Principles:
1. Human-Centered Design
   - Prioritize human welfare and dignity
   - Ensure accessibility and inclusivity
   - Respect user autonomy and consent

2. Fairness and Non-Discrimination
   - Mitigate algorithmic bias
   - Ensure equitable outcomes
   - Regular bias audits

3. Transparency and Explainability
   - Clear documentation of AI systems
   - Explainable decision-making processes
   - Open communication about capabilities and limitations

4. Privacy and Security
   - Data protection and privacy safeguards
   - Secure data handling practices
   - User data rights and control

5. Accountability and Governance
   - Clear responsibility frameworks
   - Regular monitoring and assessment
   - Mechanisms for redress

Implementation Guidelines:
- Conduct impact assessments before deployment
- Establish governance structures
- Regular monitoring and evaluation
- Continuous improvement processes

Contact: info.bd@undp.org`
  },
  {
    filename: 'dpi-mapping-methodology.pdf',
    title: 'DPI Mapping Methodology',
    content: `UNDP Digital & AI Hub - Bangladesh

DIGITAL PUBLIC INFRASTRUCTURE (DPI) MAPPING METHODOLOGY

Purpose
This methodology provides a systematic approach to mapping and
assessing Digital Public Infrastructure components in Bangladesh.

Mapping Framework:
1. Identification Phase
   - Inventory existing DPI components
   - Document system architectures
   - Map stakeholder relationships

2. Assessment Phase
   - Evaluate technical capabilities
   - Assess interoperability levels
   - Review governance structures

3. Gap Analysis
   - Identify missing components
   - Assess integration opportunities
   - Prioritize development needs

4. Documentation
   - Create comprehensive maps
   - Document findings and recommendations
   - Develop implementation roadmaps

Key Components:
- Identity Systems
- Payment Infrastructure
- Data Exchange Platforms
- Service Delivery Systems

Tools and Resources:
- DPI Assessment Toolkit
- Stakeholder Mapping Templates
- Technical Architecture Diagrams

For more information, visit our website or contact:
info.bd@undp.org`
  },
  {
    filename: 'digital-service-design-toolkit.pdf',
    title: 'Digital Service Design Toolkit',
    content: `UNDP Digital & AI Hub - Bangladesh

DIGITAL SERVICE DESIGN TOOLKIT

Introduction
A comprehensive toolkit for designing user-centered digital services
that meet the needs of citizens and government agencies.

Design Principles:
1. User-Centered Approach
   - Understand user needs and contexts
   - Involve users throughout the design process
   - Test with real users

2. Accessibility First
   - Design for all users
   - Follow WCAG guidelines
   - Ensure multi-language support

3. Mobile-First Design
   - Prioritize mobile experience
   - Responsive design patterns
   - Offline capabilities

4. Security and Privacy
   - Data protection by design
   - Secure authentication
   - Privacy-preserving features

Toolkit Components:
- User Research Templates
- Persona Development Guides
- Journey Mapping Tools
- Prototyping Templates
- Usability Testing Checklists
- Accessibility Audit Forms

Design Process:
1. Discovery and Research
2. Ideation and Concept Development
3. Prototyping and Testing
4. Implementation Support
5. Continuous Improvement

Best Practices:
- Start with user needs, not technology
- Iterate based on feedback
- Design for scale from the start
- Ensure sustainability

Contact: info.bd@undp.org`
  },
  {
    filename: 'dai-overview-brochure.pdf',
    title: 'DAI Overview Brochure',
    content: `UNDP Digital & AI Hub - Bangladesh

DIGITAL & AI HUB (DAI) OVERVIEW

Mission
To be a catalytic enabler of digital innovation and responsible AI,
driving inclusive, sustainable development in Bangladesh.

What We Do:
- Strategic Advisory & Planning
- Digital Service Design & Development
- AI Pilot Development & Implementation
- Capacity Building & Training
- Data Governance & DPI Guidance
- Monitoring & Assessment

Who We Serve:
- Government Ministries & Agencies
- Local Government Institutions
- UNDP Projects & Programs
- Development Partners
- Industry & Academia

Our Approach:
- Embedded within UNDP Bangladesh programs
- Collaborative and partnership-focused
- Knowledge sharing and reuse
- Responsible AI and ethical innovation

Key Services:
1. Advisory & Strategy
   Strategic guidance on digital transformation

2. Service & System Design
   Human-centered design for digital services

3. Data Governance & DPI
   Framework development and guidance

4. AI Pilots & PoCs
   Proof of concept development

5. Capacity Development
   Training and knowledge transfer

6. Monitoring & Assessment
   Impact evaluation and learning

Contact Information:
Email: info.bd@undp.org
Phone: +880 2 5566 7777
Website: [Your Website URL]

Partnership Opportunities:
We welcome partnerships with government, development partners,
industry, and academia to advance digital innovation in Bangladesh.`
  },
  {
    filename: 'partnership-guide.pdf',
    title: 'Partnership Guide',
    content: `UNDP Digital & AI Hub - Bangladesh

PARTNERSHIP GUIDE

How to Collaborate with DAI

Partnership Types:
1. Memorandum of Understanding (MoU)
   - Formal partnership agreements
   - Joint initiatives and programs
   - Long-term collaboration

2. Joint Pilots
   - Co-creation of digital solutions
   - Innovation projects
   - Proof of concept development

3. Research Initiatives
   - Academic partnerships
   - Research collaborations
   - Knowledge exchange

4. Capacity Building Programs
   - Training partnerships
   - Knowledge sharing
   - Technical assistance

Partnership Process:
1. Initial Inquiry
   - Contact DAI team
   - Discuss partnership interests
   - Identify alignment opportunities

2. Proposal Development
   - Define partnership scope
   - Develop work plan
   - Identify resources needed

3. Review & Approval
   - Internal review process
   - Alignment with priorities
   - Approval decision

4. Implementation
   - Execute partnership activities
   - Regular coordination
   - Monitoring and evaluation

5. Knowledge Sharing
   - Document learnings
   - Share outcomes
   - Scale successful approaches

Benefits of Partnership:
- Access to technical expertise
- Innovation opportunities
- Knowledge exchange
- Resource sharing
- Impact amplification

Getting Started:
Visit our Partners page or contact:
Email: info.bd@undp.org
Phone: +880 2 5566 7777

We look forward to collaborating with you!`
  },
  {
    filename: 'project-brief-sample.pdf',
    title: 'Project Brief Sample',
    content: `UNDP Digital & AI Hub - Bangladesh

PROJECT BRIEF TEMPLATE

Project Title: [Project Name]
Project ID: [ID]
Date: [Date]

Executive Summary:
[Brief overview of the project, objectives, and expected outcomes]

Project Objectives:
1. [Primary objective]
2. [Secondary objective]
3. [Additional objectives]

Scope:
- [Scope item 1]
- [Scope item 2]
- [Scope item 3]

Key Activities:
- [Activity 1]
- [Activity 2]
- [Activity 3]

Timeline:
Start Date: [Date]
End Date: [Date]
Duration: [Duration]

Partners & Stakeholders:
- [Partner/Stakeholder 1]
- [Partner/Stakeholder 2]

Expected Outcomes:
- [Outcome 1]
- [Outcome 2]
- [Outcome 3]

Success Metrics:
- [Metric 1]
- [Metric 2]

Budget Overview:
Total Budget: [Amount]
Funding Source: [Source]

Risks & Mitigation:
- [Risk 1]: [Mitigation]
- [Risk 2]: [Mitigation]

Contact:
Project Manager: [Name]
Email: [Email]
Phone: [Phone]

For more information, visit our Portfolio page.`
  },
  {
    filename: 'case-study-sample.pdf',
    title: 'Case Study Sample',
    content: `UNDP Digital & AI Hub - Bangladesh

CASE STUDY TEMPLATE

Project: [Project Name]
Partner: [Partner Name]
Duration: [Duration]
Status: [Status]

Challenge:
[Description of the challenge or problem addressed]

Solution:
[Description of the solution developed and implemented]

Approach:
1. [Approach step 1]
2. [Approach step 2]
3. [Approach step 3]

Key Activities:
- [Activity 1]
- [Activity 2]
- [Activity 3]

Technologies Used:
- [Technology 1]
- [Technology 2]
- [Technology 3]

Results & Impact:
- [Result 1 with metrics]
- [Result 2 with metrics]
- [Result 3 with metrics]

Lessons Learned:
- [Lesson 1]
- [Lesson 2]
- [Lesson 3]

Scalability & Replication:
[Discussion of scalability potential and replication opportunities]

Next Steps:
- [Next step 1]
- [Next step 2]

Contact:
For similar support, visit our Request Support page or contact:
Email: info.bd@undp.org`
  }
];

// Generate all PDFs
pdfs.forEach(pdf => {
  createSimplePDF(pdf.filename, pdf.title, pdf.content);
});

console.log('\nAll demo PDFs generated successfully!');

