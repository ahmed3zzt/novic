'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckIcon, StarIcon, HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/solid';
import { useApp } from '@/src/app/context/AppContext';
import { usePricingData } from '@/src/data/pricing';

export default function PricingPage() {
  const { t, language } = useApp();
  const { pricingData } = usePricingData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 py-8">
      <div className="container mx-auto px-4">
        {/* زر العودة للصفحة الرئيسية */}
        <motion.div
          initial={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8 h-8 "
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-white dark:hover:bg-slate-700 hover:shadow-lg transition-all duration-300"
          >
            {language === 'ar' ? (
              <>
                <ArrowLeftIcon className="w-5 h-5" />
                العودة للرئيسية
              </>
            ) : (
              <>
                <HomeIcon className="w-5 h-5" />
                Back to Home
              </>
            )}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6 center h-20">
            {t('pricing.title')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto center">
            {t('pricing.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-20">
          {Object.values(pricingData).map((service, serviceIndex) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: serviceIndex * 0.2 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-200 dark:border-slate-700 overflow-hidden"
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <h2 className="text-2xl font-bold mb-2">{service.title}</h2>
                <p className="text-blue-100 opacity-90 text-sm">{service.description}</p>
              </div>

              <div className="p-6">
                {service.plans.map((plan, planIndex) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: serviceIndex * 0.2 + planIndex * 0.1 }}
                    className={`mb-6 p-4 border rounded-xl ${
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
                    
                    <div className="mb-4">
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">
                        {plan.name}
                      </h3>
                      <div className="flex items-baseline gap-2">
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

                    <ul className="space-y-2 mb-4">
                      {plan.features.slice(0, 4).map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                          <CheckIcon className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/pricing/${service.slug}`}
                      className={`w-full block text-center py-3 px-4 rounded-lg font-semibold text-sm transition-all ${
                        plan.popular
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                      }`}
                    >
                      {t('pricing.viewDetails')}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* زر إضافي في الأسفل للصفحة الرئيسية */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
          >
            {language === 'ar' ? (
              <>
                <HomeIcon className="w-5 h-5" />
                العودة للصفحة الرئيسية
              </>
            ) : (
              <>
                <HomeIcon className="w-5 h-5" />
                Back to Homepage
              </>
            )}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}