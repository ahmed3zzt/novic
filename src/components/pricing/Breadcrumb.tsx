'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/24/outline';
import { useApp } from '@/src/app/context/AppContext';

interface BreadcrumbProps {
  serviceTitle: string;
}

export default function Breadcrumb({ serviceTitle }: BreadcrumbProps) {
  const { t, language } = useApp();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-8 ${language === 'ar' ? 'flex-items-center justify-start ml-1 mr-1 text-left text-justify'  : ''}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <Link href="/" className="flex items-center hover:text-blue-600 transition-colors">
        <HomeIcon className="w-4 h-4 mr-1 ml-1" />
        {t('breadcrumb.home')}
      </Link>
      <ChevronRightIcon className="w-3 h-3" />
      <Link href="/pricing" className="hover:text-blue-600 transition-colors">
        {t('breadcrumb.pricing')}
      </Link>
      <ChevronRightIcon className="w-3 h-3" />
      <span className="text-blue-600 dark:text-blue-400 font-medium ">{serviceTitle}</span>
      <ChevronRightIcon className="w-3 h-3" />
      <span className="text-gray-900 dark:text-white">{t('breadcrumb.pricing')}</span>
    </motion.nav>
  );
}