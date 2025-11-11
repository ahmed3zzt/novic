import { useApp } from '@/src/app/context/AppContext';

// نصنع hook لاستخدام الترجمة في البيانات
export const useHomepageData = () => {
  // هذا سيعمل فقط في المكونات العميلة (Client Components)
  const { t, language } = useApp();

  const services = [
    {
      id: '1',
      title: t('services.restaurantManagement'),
      description: t('services.restaurantManagement') + ' - ' + t('services.featuresTitle'),
      icon: '🍽️',
      features: [
        t('services.features.advancedPOS'),
        t('services.features.inventoryManagement'),
        t('services.features.staffScheduling'),
        t('services.features.analyticsDashboard')
      ],
      slug: 'restaurant'
    },
    {
      id: '2',
      title: t('services.cafeManagement'),
      description: t('services.cafeManagement') + ' - ' + t('services.featuresTitle'),
      icon: '☕',
      features: [
        t('services.features.menuManagement'),
        t('services.features.loyaltyProgram'),
        t('services.features.mobileOrdering'),
        t('services.features.recipeManagement')
      ],
      slug: 'cafe'
    },
    {
      id: '3',
      title: t('services.eLearning'),
      description: t('services.eLearning') + ' - ' + t('services.featuresTitle'),
      icon: '🎓',
      features: [
        t('services.features.courseManagement'),
        t('services.features.liveClasses'),
        t('services.features.assessments'),
        t('services.features.progressTracking')
      ],
      slug: 'education'
    },
    {
      id: '4',
      title: t('services.playstationLounge'),
      description: t('services.playstationLounge') + ' - ' + t('services.featuresTitle'),
      icon: '🎮',
      features: [
        t('services.features.bookingSystem'),
        t('services.features.memberManagement'),
        t('services.features.paymentProcessing'),
        t('services.features.tournamentTools')
      ],
      slug: 'playstation'
    },
    {
      id: '5',
      title: t('services.erpSystems'),
      description: t('services.erpSystems') + ' - ' + t('services.featuresTitle'),
      icon: '📊',
      features: [
        t('services.features.accounting'),
        t('services.features.inventory'),
        t('services.features.hrManagement'),
        t('services.features.reporting')
      ],
      slug: 'erp'
    },
    {
      id: '6',
      title: t('services.customDevelopment'),
      description: t('services.customDevelopment') + ' - ' + t('services.featuresTitle'),
      icon: '💻',
      features: [
        t('services.features.webApps'),
        t('services.features.mobileApps'),
        t('services.features.apiDevelopment'),
        t('services.features.systemIntegration')
      ],
      slug: 'custom'
    }
  ];

  const testimonials = [
    {
      id: '1',
      name: language === 'ar' ? 'سارة جونسون' : 'Sarah Johnson',
      role: language === 'ar' ? 'مالكة مطعم' : 'Restaurant Owner',
      company: language === 'ar' ? 'بيلا كوتشينا' : 'Bella Cucina',
      content: language === 'ar' 
        ? 'نوڤــيك غيرت تمامًا من عمليات مطعمنا. النظام بديهي وزاد من كفاءتنا بنسبة 40%.' 
        : 'Novic transformed our restaurant operations. The system is intuitive and has increased our efficiency by 40%.',
      avatar: '/avatars/sarah.jpg',
      rating: 5
    },
    {
      id: '2',
      name: language === 'ar' ? 'مايك تشين' : 'Mike Chen',
      role: language === 'ar' ? 'مدير مقهى' : 'Café Manager',
      company: language === 'ar' ? 'أوربان برو' : 'Urban Brew',
      content: language === 'ar' 
        ? 'نظام إدارة المقاهي ساعدنا في تبسيط الطلبات وتقليل الهدر. ولاء العملاء زاد بشكل ملحوظ.' 
        : 'The café management system helped us streamline orders and reduce waste. Customer loyalty increased significantly.',
      avatar: '/avatars/mike.jpg',
      rating: 5
    },
    {
      id: '3',
      name: language === 'ar' ? 'د. إيميلي روبرتس' : 'Dr. Emily Roberts',
      role: language === 'ar' ? 'مديرة جامعة' : 'University Director',
      company: language === 'ar' ? 'جامعة التكنولوجيا' : 'Tech University',
      content: language === 'ar' 
        ? 'نشر منصة التعلم الإلكتروني كان سلسًا. فريق الدعم استثنائي ودائمًا متاح.' 
        : 'Our e-learning platform deployment was seamless. The support team is exceptional and always available.',
      avatar: '/avatars/emily.jpg',
      rating: 5
    }
  ];

  const features = [
    {
      title: t('features.modernTech'),
      description: t('features.modernTechDesc'),
      icon: '🚀'
    },
    {
      title: t('features.support'),
      description: t('features.supportDesc'),
      icon: '🛡️'
    },
    {
      title: t('features.scalable'),
      description: t('features.scalableDesc'),
      icon: '📈'
    },
    {
      title: t('features.security'),
      description: t('features.securityDesc'),
      icon: '🔒'
    }
  ];

  return {
    services,
    testimonials,
    features,
    language
  };
};

// بيانات افتراضية للاستخدام في Server Components
export const defaultHomepageData = {
  services: [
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
  ],
  testimonials: [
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
  ],
  features: [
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
  ]
};