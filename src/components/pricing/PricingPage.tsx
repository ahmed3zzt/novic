'use client';

import { motion } from 'framer-motion';
import { ServicePricing } from '@/src/data/pricing-data';
import PricingHeader from './PricingHeader';
import PricingPlans from './PricingPlans';
import FeatureComparison from './FeatureComparison';
import FAQSection from './FAQSection';
import ContactCTA from './ContactCTA';
import Breadcrumb from './Breadcrumb';
import { useApp } from '@/src/app/context/AppContext';
import { usePricingData } from '@/src/data/pricing';

interface PricingPageProps {
  service: ServicePricing;
}

export default function PricingPage({ service }: PricingPageProps) {
  const { language } = useApp();
  const { pricingData } = usePricingData();
  
  // استخدام البيانات المترجمة إذا كانت متاحة، وإلا استخدام البيانات الافتراضية
  const translatedService = pricingData[service.slug] || service;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb serviceTitle={translatedService.title} />
        
        <PricingHeader 
          title={translatedService.title}
          description={translatedService.description}
        />
        
        <PricingPlans plans={translatedService.plans} />
        
        <FeatureComparison 
          features={translatedService.features}
          planNames={translatedService.plans.map(p => p.name)}
        />
        
        <FAQSection faqs={translatedService.faqs} />
        
        <ContactCTA />
      </div>
    </div>
  );
}