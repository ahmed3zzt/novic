'use client';

import { motion } from 'framer-motion';
import { ArrowRightIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import { useApp } from '@/src/app/context/AppContext';

export default function ContactCTA() {
  const { t, language } = useApp();

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6"
        >
          <ChatBubbleLeftRightIcon className="w-8 h-8" />
        </motion.div>
        
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          {language === 'ar' ? 'هل لديك أسئلة أخرى؟' : 'Still have questions?'}
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          {language === 'ar' 
            ? 'فريقنا هنا لمساعدتك في اختيار الخطة المثالية لاحتياجات عملك.'
            : 'Our team is here to help you choose the perfect plan for your business needs.'}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
          >
            {t('pricing.contactSales')}
            <ArrowRightIcon className="w-4 h-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-colors"
          >
            {language === 'ar' ? 'جدولة تجربة' : 'Schedule Demo'}
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}