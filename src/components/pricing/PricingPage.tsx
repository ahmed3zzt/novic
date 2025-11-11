'use client';

import { motion } from 'framer-motion';
import { ServicePricing } from '@/src/data/pricing';
import PricingHeader from './PricingHeader';
import PricingPlans from './PricingPlans';
import FeatureComparison from './FeatureComparison';
import FAQSection from './FAQSection';
import ContactCTA from './ContactCTA';
import Breadcrumb from './Breadcrumb';

interface PricingPageProps {
  service: ServicePricing;
}

export default function PricingPage({ service }: PricingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb serviceTitle={service.title} />
        
        <PricingHeader 
          title={service.title}
          description={service.description}
        />
        
        <PricingPlans plans={service.plans} />
        
        <FeatureComparison 
          features={service.features}
          planNames={service.plans.map(p => p.name)}
        />
        
        <FAQSection faqs={service.faqs} />
        
        <ContactCTA />
      </div>
    </div>
  );
}