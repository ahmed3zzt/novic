export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  slug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    id: '1',
    title: 'Restaurant Management',
    description: 'Complete POS, inventory, and staff management system for modern restaurants.',
    icon: '🍽️',
    features: ['Advanced POS', 'Inventory Management', 'Staff Scheduling', 'Analytics Dashboard'],
    slug: 'restaurant'
  },
  {
    id: '2',
    title: 'Café Management',
    description: 'Streamlined system for coffee shops and beverage businesses.',
    icon: '☕',
    features: ['Menu Management', 'Loyalty Program', 'Mobile Ordering', 'Recipe Management'],
    slug: 'cafe'
  },
  {
    id: '3',
    title: 'E-Learning Platforms',
    description: 'Comprehensive LMS for schools, universities, and online courses.',
    icon: '🎓',
    features: ['Course Management', 'Live Classes', 'Assessments', 'Progress Tracking'],
    slug: 'education'
  },
  {
    id: '4',
    title: 'PlayStation Lounge',
    description: 'Management system for gaming centers and entertainment venues.',
    icon: '🎮',
    features: ['Booking System', 'Member Management', 'Payment Processing', 'Tournament Tools'],
    slug: 'playstation'
  },
  {
    id: '5',
    title: 'ERP Mini Systems',
    description: 'Scalable ERP solutions for small to medium businesses.',
    icon: '📊',
    features: ['Accounting', 'Inventory', 'HR Management', 'Reporting'],
    slug: 'erp'
  },
  {
    id: '6',
    title: 'Custom Development',
    description: 'Tailored software solutions for your unique business needs.',
    icon: '💻',
    features: ['Web Apps', 'Mobile Apps', 'API Development', 'System Integration'],
    slug: 'custom'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Restaurant Owner',
    company: 'Bella Cucina',
    content: 'Novic transformed our restaurant operations. The system is intuitive and has increased our efficiency by 40%.',
    avatar: '/avatars/sarah.jpg',
    rating: 5
  },
  {
    id: '2',
    name: 'Mike Chen',
    role: 'Café Manager',
    company: 'Urban Brew',
    content: 'The café management system helped us streamline orders and reduce waste. Customer loyalty increased significantly.',
    avatar: '/avatars/mike.jpg',
    rating: 5
  },
  {
    id: '3',
    name: 'Dr. Emily Roberts',
    role: 'University Director',
    company: 'Tech University',
    content: 'Our e-learning platform deployment was seamless. The support team is exceptional and always available.',
    avatar: '/avatars/emily.jpg',
    rating: 5
  }
];

export const features: Feature[] = [
  {
    title: 'Modern Technology',
    description: 'Built with latest frameworks and cloud technologies for maximum performance.',
    icon: '🚀'
  },
  {
    title: '24/7 Support',
    description: 'Round-the-clock customer support to ensure your business never stops.',
    icon: '🛡️'
  },
  {
    title: 'Scalable Solutions',
    description: 'Systems that grow with your business, from startup to enterprise.',
    icon: '📈'
  },
  {
    title: 'Security First',
    description: 'Enterprise-grade security to protect your data and customer information.',
    icon: '🔒'
  }
];