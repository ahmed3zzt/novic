'use client';

import { motion } from 'framer-motion';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface Feature {
  name: string;
  starter: boolean | string;
  business: boolean | string;
  enterprise: boolean | string;
}

interface FeatureComparisonProps {
  features: Feature[];
  planNames: string[];
}

export default function FeatureComparison({ features, planNames }: FeatureComparisonProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="mb-20"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Feature Comparison
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Compare all features across our pricing plans
        </p>
      </div>

      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
        <div className="grid grid-cols-4 gap-8 p-8">
          {/* Feature Names */}
          <div className="col-span-1">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-6 text-lg">Features</h3>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="py-3 border-b border-gray-100 dark:border-slate-700"
                >
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {feature.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Plans */}
          {planNames.map((planName, planIndex) => (
            <div key={planName} className="col-span-1 text-center">
              <h3 className="font-bold text-gray-900 dark:text-white mb-6 text-lg">{planName}</h3>
              <div className="space-y-4">
                {features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: featureIndex * 0.1 + planIndex * 0.05 }}
                    className="py-3 border-b border-gray-100 dark:border-slate-700 flex justify-center"
                  >
                    {typeof feature[planName.toLowerCase() as keyof Feature] === 'boolean' ? (
                      feature[planName.toLowerCase() as keyof Feature] ? (
                        <CheckIcon className="w-6 h-6 text-green-500" />
                      ) : (
                        <XMarkIcon className="w-6 h-6 text-red-400" />
                      )
                    ) : (
                      <span className="text-blue-600 dark:text-blue-400 font-medium">
                        {feature[planName.toLowerCase() as keyof Feature] as string}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}