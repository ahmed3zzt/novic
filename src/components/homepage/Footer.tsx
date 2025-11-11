'use client';

import Link from 'next/link';
import { useApp } from '@/src/app/context/AppContext';

export default function Footer() {
  const { t, language } = useApp();

  return (
    <footer className="bg-gray-900 text-white" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              {t('common.novic')}
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              {['Twitter', 'LinkedIn', 'GitHub', 'Instagram'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('navigation.services')}</h3>
            <ul className="space-y-2">
              {[
                t('services.restaurantManagement'),
                t('services.cafeManagement'),
                t('services.eLearning'),
                t('services.erpSystems'),
                t('services.customDevelopment'),
                t('services.uiuxDesign')
              ].map((service) => (
                <li key={service}>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('footer.company')}</h3>
            <ul className="space-y-2">
              {[
                t('footer.aboutUs'),
                t('footer.ourTeam'),
                t('footer.careers'),
                t('navigation.contact'),
                t('footer.blog'),
                t('footer.privacyPolicy')
              ].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 {t('common.novic')}. {t('footer.rightsReserved')}</p>
        </div>
      </div>
    </footer>
  );
}