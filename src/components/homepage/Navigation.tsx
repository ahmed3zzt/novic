'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useApp } from '@/src/app/context/AppContext';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useApp();

  const navItems = {
    en: {
      services: 'Services',
      pricing: 'Pricing',
      contact: 'Contact',
      viewPricing: 'View All Pricing'
    },
    ar: {
      services: 'الخدمات',
      pricing: 'الأسعار',
      contact: 'اتصل بنا',
      viewPricing: 'عرض جميع الأسعار'
    }
  };

  const currentNav = navItems[language];

  return (
    <nav 
      className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-slate-800"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* اللوجو */}
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Novic
          </Link>

          {/* قائمة سطح المكتب */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#services" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
              {currentNav.services}
            </Link>
            <Link href="#pricing" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
              {currentNav.pricing}
            </Link>
            <Link href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
              {currentNav.contact}
            </Link>
            <Link 
              href="/pricing" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              {currentNav.viewPricing}
            </Link>
          </div>

          {/* زر القائمة المتنقلة */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* القائمة المتنقلة */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-slate-800">
            <div className="flex flex-col space-y-4">
              <Link 
                href="#services" 
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {currentNav.services}
              </Link>
              <Link 
                href="#pricing" 
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {currentNav.pricing}
              </Link>
              <Link 
                href="#contact" 
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {currentNav.contact}
              </Link>
              <Link 
                href="/pricing" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl font-semibold text-center"
                onClick={() => setIsOpen(false)}
              >
                {currentNav.viewPricing}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}