'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckIcon, StarIcon } from '@heroicons/react/24/solid';
import { useApp } from '@/src/app/context/AppContext';
import { usePricingData } from '@/src/data/pricing';

export default function PricingSection() {
  const { t, language } = useApp();
  const { pricingData } = usePricingData();
  const featuredServices = Object.values(pricingData).slice(0, 3);

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 center">
            {t('pricing.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto center">
            {t('pricing.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {featuredServices.map((service, serviceIndex) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: serviceIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-200 dark:border-slate-700 overflow-hidden"
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            >
              {/* Service Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                <p className="text-blue-100 opacity-90 text-sm">{service.description}</p>
              </div>

              {/* Plans */}
              <div className="p-6 space-y-6">
                {service.plans.slice(0, 2).map((plan, planIndex) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: serviceIndex * 0.2 + planIndex * 0.1 }}
                    viewport={{ once: true }}
                    className={`border rounded-xl p-4 ${
                      plan.popular 
                        ? 'border-blue-300 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                        : 'border-gray-200 dark:border-slate-600'
                    }`}
                  >
                    {plan.popular && (
                      <div className="flex items-center gap-1 mb-2">
                        <StarIcon className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                          {t('pricing.mostPopular')}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">
                          {plan.name}
                        </h4>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-2xl font-bold text-gray-900 dark:text-white">
                            {plan.monthly}
                          </span>
                          <span className="text-gray-600 dark:text-gray-400 text-sm">
                            /{t('common.month')}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {t('common.or')} {plan.oneTime} {t('common.oneTimePurchase')}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {plan.features.slice(0, 3).map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                          <CheckIcon className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                      {plan.features.length > 3 && (
                        <li className="text-sm text-blue-600 dark:text-blue-400">
                          +{plan.features.length - 3} {t('common.seeAllFeatures')}
                        </li>
                      )}
                    </ul>

                    <div className="flex gap-2">
                      <Link
                        href={`/pricing/${service.slug}`}
                        className={`flex-1 text-center py-2 px-4 rounded-lg font-semibold text-sm transition-all ${
                          plan.popular
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                        }`}
                      >
                        {t('pricing.viewDetails')}
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* View All Plans CTA */}
              <div className="border-t border-gray-200 dark:border-slate-700 p-6">
                <Link
                  href={`/pricing/${service.slug}`}
                  className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-3 px-6 rounded-xl font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors text-center block"
                >
                  {t('pricing.viewAllPlans')}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-gray-200 dark:border-slate-700 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 center">
              {t('pricing.customSolution')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto center">
              {t('pricing.customDesc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/pricing/custom"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                {t('pricing.getCustomQuote')}
              </Link>
              <button className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-xl font-semibold hover:border-blue-500 transition-colors">
                {t('pricing.contactSales')}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}