'use client';

import { motion } from 'framer-motion';
import { PricingPlan } from '@/src/data/pricing-data';
import { CheckIcon, StarIcon } from '@heroicons/react/24/solid';
import { useApp } from '@/src/app/context/AppContext';

interface PricingPlansProps {
  plans: PricingPlan[];
}

export default function PricingPlans({ plans }: PricingPlansProps) {
  const { t, language } = useApp();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
    >
      {plans.map((plan, index) => (
        <motion.div
          key={plan.name}
          variants={cardVariants}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className={`relative rounded-2xl p-8 backdrop-blur-sm border ${
            plan.popular 
              ? 'bg-white/80 dark:bg-slate-800/80 border-blue-300 shadow-2xl shadow-blue-500/20 scale-105' 
              : 'bg-white/60 dark:bg-slate-800/60 border-gray-200 dark:border-slate-700 shadow-xl'
          }`}
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
          {plan.popular && (
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center"
              >
                <StarIcon className="w-4 h-4 mr-1" />
                {t('pricing.mostPopular')}
              </motion.div>
            </div>
          )}

          <div className="text-center mb-8">
            <h3 className={`text-2xl font-bold ${
              plan.popular ? 'text-blue-600' : 'text-gray-900 dark:text-white'
            }`}>
              {plan.name}
            </h3>
            
            <div className="mt-6">
              <div className="flex items-center justify-center gap-2">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  {plan.monthly}
                </span>
                <span className="text-gray-600 dark:text-gray-400">/{t('common.month')}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                {t('common.or')} {plan.oneTime} {t('common.oneTimePurchase')}
              </p>
            </div>
          </div>

          <ul className="space-y-4 mb-8 h-[52%]">
            {plan.features.map((feature, featureIndex) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + featureIndex * 0.1 }}
                className="flex items-center text-gray-700 dark:text-gray-300"
              >
                <CheckIcon className={`w-5 h-5 mr-3 ml-3 ${plan.popular ? 'text-blue-500' : 'text-green-500'}`} />
                {feature}
              </motion.li>
            ))}
          </ul>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-full py-4 px-6 rounded-xl font-semibold transition-all ${
              plan.popular
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25'
                : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100'
            }`}
          >
            {plan.name === t('pricing.plans.enterprise') ? t('pricing.requestDemo') : t('pricing.startNow')}
          </motion.button>
        </motion.div>
      ))}
    </motion.section>
  );
}