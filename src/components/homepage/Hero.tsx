'use client';

import { motion } from 'framer-motion';
import { ArrowRightIcon, PlayCircleIcon, MoonIcon, SunIcon, LanguageIcon } from '@heroicons/react/24/outline';
import { useApp } from '@/src/app/context/AppContext';
import { Span } from 'next/dist/trace';

export default function Hero() {
  const { language, theme, toggleLanguage, toggleTheme, t } = useApp();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* أزرار التحكم في اللغة والثيم */}
      <div className="absolute top-6 right-6 z-20 flex gap-3">
        {/* زر تغيير اللغة */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleLanguage}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-gray-200 dark:border-slate-700 rounded-xl p-3 shadow-lg hover:shadow-xl transition-all"
          title={language === 'en' ? 'Switch to Arabic' : 'التغيير إلى الإنجليزية'}
        >
          <div className="flex items-center gap-2">
            <LanguageIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {language === 'en' ? 'AR' : 'EN'}
            </span>
          </div>
        </motion.button>

        {/* زر تغيير الثيم */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-gray-200 dark:border-slate-700 rounded-xl p-3 shadow-lg hover:shadow-xl transition-all"
          title={theme === 'light' ? 'Switch to Dark Mode' : 'التغيير إلى الوضع النهاري'}
        >
          {theme === 'light' ? (
            <MoonIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          ) : (
            <SunIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          )}
        </motion.button>
      </div>

      {/* الخلفية المتحركة */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4  flex flex-col items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 center"
          >
            <span className="bg-gradient-to-r  from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {language === 'en' ? 'NOVIC' : 'نوڤــــيــك'}
            </span>
            <br />
            
            <span className="text-gray-900 dark:text-white pt-2">
              {language === 'en' ? 'Excellence' : 'التمييز الرقمي'}
            </span>
          </motion.h1>
          <br />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed center w-full"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/25"
            >
              {t('hero.startProject')}
              <ArrowRightIcon className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-xl font-semibold flex items-center gap-2 hover:border-blue-500 transition-colors"
            >
              <PlayCircleIcon className="w-5 h-5" />
              {t('hero.watchDemo')}
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {[
              { number: '50+', key: 'hero.projectsDelivered' },
              { number: '98%', key: 'hero.clientSatisfaction' },
              { number: '24/7', key: 'hero.support' },
              { number: language === 'en' ? '5★' : '٥ نجوم', key: 'hero.rating' }
            ].map((stat, index) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-5xl font-bold text-gray-900 dark:text-white">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-sm  md:text-base">
                  {t(stat.key)}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}