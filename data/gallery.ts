export interface GalleryPhoto {
  id: string;
  title: string;
  description: string;
  category: 'Events' | 'Workshops' | 'Training' | 'Meetings' | 'Field Visits' | 'Awards';
  date: string;
  imageUrl: string;
  thumbnailUrl?: string;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: '1',
    title: 'Digital Transformation Summit 2024',
    description: 'Opening session with government officials and UNDP representatives',
    category: 'Events',
    date: '2024-11-25',
    imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop',
  },
  {
    id: '2',
    title: 'AI Capacity Building Workshop',
    description: 'Hands-on training session on AI tools for government officials',
    category: 'Training',
    date: '2024-12-10',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
  },
  {
    id: '3',
    title: 'Stakeholder Consultation Meeting',
    description: 'Discussion on digital public infrastructure with development partners',
    category: 'Meetings',
    date: '2024-11-15',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop',
  },
  {
    id: '4',
    title: 'Field Visit - Digital Service Delivery',
    description: 'On-site visit to local government institution implementing digital services',
    category: 'Field Visits',
    date: '2024-10-20',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
  },
  {
    id: '5',
    title: 'Responsible AI Workshop',
    description: 'Deep dive session on AI ethics and responsible AI practices',
    category: 'Workshops',
    date: '2024-11-10',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop',
  },
  {
    id: '6',
    title: 'Innovation Lab Opening',
    description: 'Inauguration of the DNCC Innovation Lab',
    category: 'Events',
    date: '2024-09-15',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
  },
  {
    id: '7',
    title: 'DPI Mapping Training Session',
    description: 'Training government officials on digital public infrastructure mapping',
    category: 'Training',
    date: '2024-12-05',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
  },
  {
    id: '8',
    title: 'Partnership Signing Ceremony',
    description: 'MoU signing with development partners for digital innovation collaboration',
    category: 'Events',
    date: '2024-10-10',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&h=600&fit=crop',
  },
  {
    id: '9',
    title: 'Focus Group Discussion',
    description: 'FGD session on policy frameworks and change management',
    category: 'Meetings',
    date: '2024-11-20',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
  },
  {
    id: '10',
    title: 'Award Ceremony - Innovation Excellence',
    description: 'Recognition of outstanding digital innovation projects',
    category: 'Awards',
    date: '2024-11-25',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop',
  },
  {
    id: '11',
    title: 'Mobile Health App Demonstration',
    description: 'Demonstrating mobile health application to healthcare workers',
    category: 'Field Visits',
    date: '2024-10-05',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
  },
  {
    id: '12',
    title: 'Webinar: Scaling Digital Solutions',
    description: 'Online session on strategies for scaling digital solutions',
    category: 'Training',
    date: '2024-11-05',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop',
  },
];

