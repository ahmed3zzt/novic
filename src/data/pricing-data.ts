export interface PricingPlan {
  name: string;
  monthly: string;
  oneTime: string;
  features: string[];
  popular?: boolean;
}

export interface ServicePricing {
  title: string;
  description: string;
  slug: string;
  plans: PricingPlan[];
  features: {
    name: string;
    starter: boolean | string;
    business: boolean | string;
    enterprise: boolean | string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

// تعريف نوع للمفاتيح
export type ServiceSlug = 'restaurant' | 'cafe' | 'education' | 'playstation' | 'erp' | 'custom';

// بيانات افتراضية بالدولار للاستخدام في Server Components
export const defaultPricingData: Record<ServiceSlug, ServicePricing> = {
  restaurant: {
    title: 'Restaurant Management System',
    description: 'Advanced POS, inventory, employees, reports, orders, cloud dashboard.',
    slug: 'restaurant',
    plans: [
      {
        name: 'Starter',
        monthly: '$29',
        oneTime: '$199',
        features: [
          'Basic POS System',
          'Inventory Management Lite',
          'Daily Sales Reports',
          'Table Management',
          'Basic Customer Database',
          'Email Support'
        ]
      },
      {
        name: 'Business',
        monthly: '$59',
        oneTime: '$399',
        features: [
          'Full POS with Advanced Features',
          'Inventory Management Pro',
          'Real-time Cloud Dashboard',
          'Staff Management System',
          'Advanced Analytics & Reports',
          'Multi-location Support',
          'Priority Support',
          'Mobile App Access'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        monthly: '$99',
        oneTime: '$699',
        features: [
          'Full Restaurant ERP System',
          'Multi-branch Management',
          'AI-Powered Analytics & Reports',
          'Custom Integrations',
          'White-label Solution',
          'Unlimited Staff Accounts',
          '24/7 Dedicated Support',
          'Hardware Integration',
          'API Access'
        ]
      }
    ],
    features: [
      { name: 'POS System', starter: true, business: true, enterprise: true },
      { name: 'Inventory Management', starter: 'Basic', business: 'Advanced', enterprise: 'AI-Powered' },
      { name: 'Cloud Dashboard', starter: false, business: true, enterprise: true },
      { name: 'Multi-location', starter: false, business: true, enterprise: true },
      { name: 'Staff Management', starter: false, business: true, enterprise: true },
      { name: 'Mobile App', starter: false, business: true, enterprise: true },
      { name: 'API Access', starter: false, business: false, enterprise: true },
      { name: 'White-label', starter: false, business: false, enterprise: true }
    ],
    faqs: [
      {
        question: 'Can I switch between monthly and one-time payment?',
        answer: 'Yes, you can switch between payment models at any time. The one-time payment includes lifetime updates for the major version.'
      },
      {
        question: 'Is there a free trial available?',
        answer: 'We offer a 14-day free trial for all plans with full access to all features. No credit card required.'
      }
    ]
  },
  cafe: {
    title: 'Café Management System',
    description: 'Streamlined management solution for cafes, coffee shops, and beverage businesses.',
    slug: 'cafe',
    plans: [
      {
        name: 'Starter',
        monthly: '$24',
        oneTime: '$169',
        features: [
          'Basic Café POS',
          'Menu Management',
          'Daily Sales Tracking',
          'Customer Loyalty Program',
          'Basic Reporting',
          'Email Support'
        ]
      },
      {
        name: 'Business',
        monthly: '$49',
        oneTime: '$349',
        features: [
          'Advanced Café POS',
          'Inventory & Recipe Management',
          'Staff Scheduling',
          'Advanced Loyalty System',
          'Multi-payment Options',
          'Mobile Ordering',
          'Priority Support'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        monthly: '$89',
        oneTime: '$599',
        features: [
          'Full Café Management Suite',
          'AI Inventory Optimization',
          'Multi-location Management',
          'Custom Mobile App',
          'Integration with Delivery Apps',
          'Advanced Analytics Dashboard',
          '24/7 Support',
          'Hardware Bundle'
        ]
      }
    ],
    features: [
      { name: 'Café POS', starter: true, business: true, enterprise: true },
      { name: 'Recipe Management', starter: 'Basic', business: 'Advanced', enterprise: 'AI-Optimized' },
      { name: 'Loyalty Program', starter: true, business: 'Advanced', enterprise: 'Custom' },
      { name: 'Mobile Ordering', starter: false, business: true, enterprise: true },
      { name: 'Multi-location', starter: false, business: false, enterprise: true },
      { name: 'Delivery Integration', starter: false, business: false, enterprise: true }
    ],
    faqs: [
      {
        question: 'Can I manage multiple cafe locations?',
        answer: 'Yes, our Enterprise plan supports unlimited locations with centralized management and reporting.'
      }
    ]
  },
  education: {
    title: 'E-Learning Platform',
    description: 'Comprehensive learning management system for schools, universities, and online courses.',
    slug: 'education',
    plans: [
      {
        name: 'Starter',
        monthly: '$49',
        oneTime: '$299',
        features: [
          'Course Management',
          'Student Enrollment',
          'Basic Assessments',
          'Content Library',
          'Progress Tracking',
          'Email Support',
          'Up to 100 Students'
        ]
      },
      {
        name: 'Business',
        monthly: '$79',
        oneTime: '$499',
        features: [
          'Live Virtual Classes',
          'Advanced Assessments & Exams',
          'Analytics Dashboard',
          'Gamification Features',
          'Certificate Generation',
          'Priority Support',
          'Up to 1000 Students',
          'Mobile App'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        monthly: '$149',
        oneTime: '$999',
        features: [
          'Full LMS Platform',
          'White-label Solution',
          'Custom Mobile Apps',
          'AI-Powered Recommendations',
          'Advanced Reporting Suite',
          'SCORM Compliance',
          'API & Webhooks',
          'Unlimited Students',
          '24/7 Dedicated Support'
        ]
      }
    ],
    features: [
      { name: 'Course Management', starter: true, business: true, enterprise: true },
      { name: 'Live Classes', starter: false, business: true, enterprise: true },
      { name: 'Assessments', starter: 'Basic', business: 'Advanced', enterprise: 'AI-Proctored' },
      { name: 'Mobile App', starter: false, business: true, enterprise: 'Custom' },
      { name: 'Analytics', starter: 'Basic', business: 'Advanced', enterprise: 'AI-Powered' },
      { name: 'White-label', starter: false, business: false, enterprise: true },
      { name: 'API Access', starter: false, business: false, enterprise: true }
    ],
    faqs: [
      {
        question: 'Can I migrate my existing courses?',
        answer: 'Yes, we provide migration tools and services to help you transfer your existing content to our platform.'
      }
    ]
  },
  playstation: {
    title: 'PlayStation Lounge System',
    description: 'Complete management solution for gaming centers and entertainment venues.',
    slug: 'playstation',
    plans: [
      {
        name: 'Starter',
        monthly: '$39',
        oneTime: '$249',
        features: [
          'Basic Booking System',
          'Member Management',
          'Payment Processing',
          'Basic Reporting',
          'Email Support'
        ]
      },
      {
        name: 'Business',
        monthly: '$69',
        oneTime: '$449',
        features: [
          'Advanced Booking System',
          'Tournament Management',
          'Multi-payment Options',
          'Loyalty Program',
          'Analytics Dashboard',
          'Priority Support'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        monthly: '$119',
        oneTime: '$799',
        features: [
          'Full Gaming Center Suite',
          'Multi-location Management',
          'Custom Tournament Tools',
          'Advanced Analytics',
          'Hardware Integration',
          '24/7 Support',
          'API Access'
        ]
      }
    ],
    features: [
      { name: 'Booking System', starter: true, business: true, enterprise: true },
      { name: 'Tournament Tools', starter: false, business: true, enterprise: 'Advanced' },
      { name: 'Multi-location', starter: false, business: false, enterprise: true },
      { name: 'Hardware Integration', starter: false, business: false, enterprise: true }
    ],
    faqs: [
      {
        question: 'Can I manage multiple gaming locations?',
        answer: 'Yes, our Enterprise plan supports multiple locations with centralized management.'
      }
    ]
  },
  erp: {
    title: 'ERP Mini System',
    description: 'Scalable ERP solutions for small to medium businesses.',
    slug: 'erp',
    plans: [
      {
        name: 'Starter',
        monthly: '$59',
        oneTime: '$399',
        features: [
          'Basic Accounting',
          'Inventory Management',
          'HR Management Lite',
          'Basic Reporting',
          'Email Support'
        ]
      },
      {
        name: 'Business',
        monthly: '$99',
        oneTime: '$699',
        features: [
          'Advanced Accounting',
          'Inventory Pro',
          'HR Management Pro',
          'Advanced Analytics',
          'Multi-department Support',
          'Priority Support'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        monthly: '$159',
        oneTime: '$1199',
        features: [
          'Full ERP Suite',
          'Multi-branch Management',
          'Custom Modules',
          'AI-Powered Insights',
          'Advanced Security',
          '24/7 Support',
          'API Access'
        ]
      }
    ],
    features: [
      { name: 'Accounting', starter: true, business: true, enterprise: true },
      { name: 'Inventory', starter: 'Basic', business: 'Advanced', enterprise: 'AI-Optimized' },
      { name: 'HR Management', starter: 'Lite', business: 'Pro', enterprise: 'Enterprise' },
      { name: 'Multi-branch', starter: false, business: false, enterprise: true }
    ],
    faqs: [
      {
        question: 'Can I customize the ERP modules?',
        answer: 'Yes, our Enterprise plan offers custom module development and integration.'
      }
    ]
  },
  custom: {
    title: 'Custom Software Development',
    description: 'Tailored software solutions for your unique business needs.',
    slug: 'custom',
    plans: [
      {
        name: 'Starter',
        monthly: '$79',
        oneTime: '$499',
        features: [
          'Basic Web Application',
          'Responsive Design',
          'Basic Features',
          '3 Months Support',
          'Documentation'
        ]
      },
      {
        name: 'Business',
        monthly: '$149',
        oneTime: '$999',
        features: [
          'Advanced Web Application',
          'Mobile App',
          'Custom Features',
          '6 Months Support',
          'API Development',
          'Training Sessions'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        monthly: '$299',
        oneTime: '$1999',
        features: [
          'Full Stack Solution',
          'Multiple Platforms',
          'Advanced Integrations',
          '1 Year Support',
          'Custom AI Features',
          'Dedicated Team',
          'Priority Development'
        ]
      }
    ],
    features: [
      { name: 'Web Development', starter: true, business: true, enterprise: true },
      { name: 'Mobile App', starter: false, business: true, enterprise: true },
      { name: 'Custom Features', starter: 'Basic', business: 'Advanced', enterprise: 'AI-Powered' },
      { name: 'Support Period', starter: '3 Months', business: '6 Months', enterprise: '1 Year' }
    ],
    faqs: [
      {
        question: 'Can I request custom features?',
        answer: 'Yes, we specialize in custom development and can build features specifically for your business needs.'
      }
    ]
  }
};

export const allServices = Object.values(defaultPricingData);

// دالة مساعدة للحصول على المفاتيح
export const getServiceSlugs = (): ServiceSlug[] => {
  return Object.keys(defaultPricingData) as ServiceSlug[];
};