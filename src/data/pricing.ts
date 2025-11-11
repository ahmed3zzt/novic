'use client';

import { useApp } from '@/src/app/context/AppContext';
import { PricingPlan, ServicePricing } from './pricing-data';

// دالة لتحويل الأسعار إلى الجنيه المصري
const convertToEGP = (usdPrice: string, language: string): string => {
  const usdNumber = parseInt(usdPrice.replace('$', ''));
  const egpRate = 50; // سعر الصرف التقريبي
  const egpPrice = usdNumber * egpRate;
  
  if (language === 'ar') {
    return `${egpPrice.toLocaleString('ar-EG')} ج.م`;
  } else {
    return `EGP ${egpPrice.toLocaleString('en-US')}`;
  }
};

export const usePricingData = () => {
  const { t, language } = useApp();

  const pricingData: Record<string, ServicePricing> = {
    restaurant: {
      title: t('services.restaurantManagement'),
      description: language === 'ar' 
        ? 'نظام متقدم لنقاط البيع، المخزون، الموظفين، التقارير، الطلبات، ولوحة التحكم السحابية للمطاعم الحديثة.'
        : 'Advanced POS, inventory, employees, reports, orders, and cloud dashboard for modern restaurants.',
      slug: 'restaurant',
      plans: [
        {
          name: t('pricing.plans.starter'),
          monthly: convertToEGP('$29', language),
          oneTime: convertToEGP('$199', language),
          features: [
            t('pricing.features.basicPOS'),
            t('pricing.features.inventoryLite'),
            t('pricing.features.dailyReports'),
            t('pricing.features.tableManagement'),
            t('pricing.features.customerDatabase'),
            t('pricing.features.emailSupport')
          ]
        },
        {
          name: t('pricing.plans.business'),
          monthly: convertToEGP('$59', language),
          oneTime: convertToEGP('$399', language),
          features: [
            t('pricing.features.fullPOS'),
            t('pricing.features.inventoryPro'),
            t('pricing.features.cloudDashboard'),
            t('pricing.features.staffManagement'),
            t('pricing.features.advancedAnalytics'),
            t('pricing.features.multiLocation'),
            t('pricing.features.prioritySupport'),
            t('pricing.features.mobileApp')
          ],
          popular: true
        },
        {
          name: t('pricing.plans.enterprise'),
          monthly: convertToEGP('$99', language),
          oneTime: convertToEGP('$699', language),
          features: [
            t('pricing.features.fullERP'),
            t('pricing.features.multiBranch'),
            t('pricing.features.aiAnalytics'),
            t('pricing.features.customIntegrations'),
            t('pricing.features.whiteLabel'),
            t('pricing.features.unlimitedStaff'),
            t('pricing.features.dedicatedSupport'),
            t('pricing.features.hardwareIntegration'),
            t('pricing.features.apiAccess')
          ]
        }
      ],
      features: [
        { 
          name: t('pricing.features.basicPOS'), 
          starter: true, 
          business: true, 
          enterprise: true 
        },
        { 
          name: t('pricing.features.inventoryLite'), 
          starter: language === 'ar' ? 'مبسطة' : 'Lite', 
          business: language === 'ar' ? 'متقدمة' : 'Pro', 
          enterprise: language === 'ar' ? 'بالذكاء الاصطناعي' : 'AI-Powered' 
        },
        { 
          name: t('pricing.features.cloudDashboard'), 
          starter: false, 
          business: true, 
          enterprise: true 
        },
        { 
          name: t('pricing.features.multiLocation'), 
          starter: false, 
          business: true, 
          enterprise: true 
        },
        { 
          name: t('pricing.features.staffManagement'), 
          starter: false, 
          business: true, 
          enterprise: true 
        },
        { 
          name: t('pricing.features.mobileApp'), 
          starter: false, 
          business: true, 
          enterprise: true 
        },
        { 
          name: t('pricing.features.apiAccess'), 
          starter: false, 
          business: false, 
          enterprise: true 
        },
        { 
          name: t('pricing.features.whiteLabel'), 
          starter: false, 
          business: false, 
          enterprise: true 
        }
      ],
      faqs: [
        {
          question: language === 'ar' 
            ? 'هل يمكنني التبديل بين الدفع الشهري وشراء لمرة واحدة؟'
            : 'Can I switch between monthly and one-time payment?',
          answer: language === 'ar'
            ? 'نعم، يمكنك التبديل بين نماذج الدفع في أي وقت. الدفعة لمرة واحدة تشمل تحديثات مدى الحياة للإصدار الرئيسي.'
            : 'Yes, you can switch between payment models at any time. The one-time payment includes lifetime updates for the major version.'
        },
        {
          question: language === 'ar'
            ? 'هل هناك نسخة تجريبية مجانية متاحة؟'
            : 'Is there a free trial available?',
          answer: language === 'ar'
            ? 'نحن نقدم نسخة تجريبية مجانية لمدة 14 يوم لجميع الخطط مع وصول كامل لجميع الميزات. لا حاجة لبطاقة ائتمان.'
            : 'We offer a 14-day free trial for all plans with full access to all features. No credit card required.'
        }
      ]
    },
    cafe: {
      title: t('services.cafeManagement'),
      description: language === 'ar'
        ? 'حل إدارة مبسط للمقاهي ومحلات القهوة وأعمال المشروبات مع طلب متكامل وإدارة المخزون.'
        : 'Streamlined management solution for cafes, coffee shops, and beverage businesses with integrated ordering and inventory.',
      slug: 'cafe',
      plans: [
        {
          name: t('pricing.plans.starter'),
          monthly: convertToEGP('$24', language),
          oneTime: convertToEGP('$169', language),
          features: [
            language === 'ar' ? 'نقاط بيع أساسي للمقاهي' : 'Basic Café POS',
            language === 'ar' ? 'إدارة القوائم' : 'Menu Management',
            language === 'ar' ? 'تتبع المبيعات اليومية' : 'Daily Sales Tracking',
            language === 'ar' ? 'برنامج ولاء العملاء' : 'Customer Loyalty Program',
            language === 'ar' ? 'تقارير أساسية' : 'Basic Reporting',
            language === 'ar' ? 'دعم البريد الإلكتروني' : 'Email Support'
          ]
        },
        {
          name: t('pricing.plans.business'),
          monthly: convertToEGP('$49', language),
          oneTime: convertToEGP('$349', language),
          features: [
            language === 'ar' ? 'نقاط بيع متقدم للمقاهي' : 'Advanced Café POS',
            language === 'ar' ? 'إدارة المخزون والوصفات' : 'Inventory & Recipe Management',
            language === 'ar' ? 'جدولة الموظفين' : 'Staff Scheduling',
            language === 'ar' ? 'نظام ولاء متقدم' : 'Advanced Loyalty System',
            language === 'ar' ? 'خيارات دفع متعددة' : 'Multi-payment Options',
            language === 'ar' ? 'طلب عبر الهاتف' : 'Mobile Ordering',
            language === 'ar' ? 'دعم مميز' : 'Priority Support'
          ],
          popular: true
        },
        {
          name: t('pricing.plans.enterprise'),
          monthly: convertToEGP('$89', language),
          oneTime: convertToEGP('$599', language),
          features: [
            language === 'ar' ? 'مجموعة إدارة مقاهي كاملة' : 'Full Café Management Suite',
            language === 'ar' ? 'تحسين المخزون بالذكاء الاصطناعي' : 'AI Inventory Optimization',
            language === 'ar' ? 'إدارة مواقع متعددة' : 'Multi-location Management',
            language === 'ar' ? 'تطبيق جوال مخصص' : 'Custom Mobile App',
            language === 'ar' ? 'التكامل مع تطبيقات التوصيل' : 'Integration with Delivery Apps',
            language === 'ar' ? 'لوحة تحليلات متقدمة' : 'Advanced Analytics Dashboard',
            language === 'ar' ? 'دعم 24/7' : '24/7 Support',
            language === 'ar' ? 'حزمة أجهزة' : 'Hardware Bundle'
          ]
        }
      ],
      features: [
        { 
          name: language === 'ar' ? 'نقاط بيع المقاهي' : 'Café POS', 
          starter: true, 
          business: true, 
          enterprise: true 
        },
        { 
          name: language === 'ar' ? 'إدارة الوصفات' : 'Recipe Management', 
          starter: language === 'ar' ? 'أساسي' : 'Basic', 
          business: language === 'ar' ? 'متقدم' : 'Advanced', 
          enterprise: language === 'ar' ? 'محسن بالذكاء الاصطناعي' : 'AI-Optimized' 
        },
        { 
          name: language === 'ar' ? 'برنامج الولاء' : 'Loyalty Program', 
          starter: true, 
          business: language === 'ar' ? 'متقدم' : 'Advanced', 
          enterprise: language === 'ar' ? 'مخصص' : 'Custom' 
        },
        { 
          name: language === 'ar' ? 'طلب عبر الهاتف' : 'Mobile Ordering', 
          starter: false, 
          business: true, 
          enterprise: true 
        },
        { 
          name: language === 'ar' ? 'مواقع متعددة' : 'Multi-location', 
          starter: false, 
          business: false, 
          enterprise: true 
        },
        { 
          name: language === 'ar' ? 'تكامل التوصيل' : 'Delivery Integration', 
          starter: false, 
          business: false, 
          enterprise: true 
        }
      ],
      faqs: [
        {
          question: language === 'ar'
            ? 'هل يمكنني إدارة عدة مواقع للمقاهي؟'
            : 'Can I manage multiple cafe locations?',
          answer: language === 'ar'
            ? 'نعم، خطتنا للمؤسسات تدعم عدد غير محدود من المواقع مع إدارة مركزية وإعداد تقارير.'
            : 'Yes, our Enterprise plan supports unlimited locations with centralized management and reporting.'
        }
      ]
    },
    education: {
      title: t('services.eLearning'),
      description: language === 'ar'
        ? 'منصة تعلم إلكتروني شاملة للمدارس والجامعات ومقدمي الدورات عبر الإنترنت مع تتبع متقدم وتحليلات.'
        : 'Comprehensive learning management system for schools, universities, and online course providers with advanced tracking and analytics.',
      slug: 'education',
      plans: [
        {
          name: t('pricing.plans.starter'),
          monthly: convertToEGP('$49', language),
          oneTime: convertToEGP('$299', language),
          features: [
            language === 'ar' ? 'إدارة الدورات' : 'Course Management',
            language === 'ar' ? 'تسجيل الطلاب' : 'Student Enrollment',
            language === 'ar' ? 'تقييمات أساسية' : 'Basic Assessments',
            language === 'ar' ? 'مكتبة المحتوى' : 'Content Library',
            language === 'ar' ? 'تتبع التقدم' : 'Progress Tracking',
            language === 'ar' ? 'دعم البريد الإلكتروني' : 'Email Support',
            language === 'ar' ? 'حتى 100 طالب' : 'Up to 100 Students'
          ]
        },
        {
          name: t('pricing.plans.business'),
          monthly: convertToEGP('$79', language),
          oneTime: convertToEGP('$499', language),
          features: [
            language === 'ar' ? 'فصول افتراضية مباشرة' : 'Live Virtual Classes',
            language === 'ar' ? 'تقييمات وامتحانات متقدمة' : 'Advanced Assessments & Exams',
            language === 'ar' ? 'لوحة تحليلات' : 'Analytics Dashboard',
            language === 'ar' ? 'ميزات الألعاب' : 'Gamification Features',
            language === 'ar' ? 'إنشاء الشهادات' : 'Certificate Generation',
            language === 'ar' ? 'دعم مميز' : 'Priority Support',
            language === 'ar' ? 'حتى 1000 طالب' : 'Up to 1000 Students',
            language === 'ar' ? 'تطبيق جوال' : 'Mobile App'
          ],
          popular: true
        },
        {
          name: t('pricing.plans.enterprise'),
          monthly: convertToEGP('$149', language),
          oneTime: convertToEGP('$999', language),
          features: [
            language === 'ar' ? 'منصة LMS كاملة' : 'Full LMS Platform',
            language === 'ar' ? 'حل white-label' : 'White-label Solution',
            language === 'ar' ? 'تطبيقات جوال مخصصة' : 'Custom Mobile Apps',
            language === 'ar' ? 'توصيات بالذكاء الاصطناعي' : 'AI-Powered Recommendations',
            language === 'ar' ? 'مجموعة تقارير متقدمة' : 'Advanced Reporting Suite',
            language === 'ar' ? 'توافق SCORM' : 'SCORM Compliance',
            language === 'ar' ? 'API & Webhooks' : 'API & Webhooks',
            language === 'ar' ? 'طلاب غير محدودين' : 'Unlimited Students',
            language === 'ar' ? 'دعم مخصص 24/7' : '24/7 Dedicated Support'
          ]
        }
      ],
      features: [
        { 
          name: language === 'ar' ? 'إدارة الدورات' : 'Course Management', 
          starter: true, 
          business: true, 
          enterprise: true 
        },
        { 
          name: language === 'ar' ? 'فصول مباشرة' : 'Live Classes', 
          starter: false, 
          business: true, 
          enterprise: true 
        },
        { 
          name: language === 'ar' ? 'التقييمات' : 'Assessments', 
          starter: language === 'ar' ? 'أساسي' : 'Basic', 
          business: language === 'ar' ? 'متقدم' : 'Advanced', 
          enterprise: language === 'ar' ? 'مراقب بالذكاء الاصطناعي' : 'AI-Proctored' 
        },
        { 
          name: language === 'ar' ? 'تطبيق جوال' : 'Mobile App', 
          starter: false, 
          business: true, 
          enterprise: language === 'ar' ? 'مخصص' : 'Custom' 
        },
        { 
          name: language === 'ar' ? 'التحليلات' : 'Analytics', 
          starter: language === 'ar' ? 'أساسي' : 'Basic', 
          business: language === 'ar' ? 'متقدم' : 'Advanced', 
          enterprise: language === 'ar' ? 'بالذكاء الاصطناعي' : 'AI-Powered' 
        },
        { 
          name: language === 'ar' ? 'white-label' : 'White-label', 
          starter: false, 
          business: false, 
          enterprise: true 
        },
        { 
          name: language === 'ar' ? 'وصول API' : 'API Access', 
          starter: false, 
          business: false, 
          enterprise: true 
        }
      ],
      faqs: [
        {
          question: language === 'ar'
            ? 'هل يمكنني نقل دوراتي الحالية؟'
            : 'Can I migrate my existing courses?',
          answer: language === 'ar'
            ? 'نعم، نوفر أدوات وخدمات نقل لمساعدتك في نقل محتواك الحالي إلى منصتنا.'
            : 'Yes, we provide migration tools and services to help you transfer your existing content to our platform.'
        }
      ]
    }
  };

  return { pricingData, allServices: Object.values(pricingData) };
};