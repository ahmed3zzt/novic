import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PricingPage from '@/src/components/pricing/PricingPage';
import { defaultPricingData, getServiceSlugs, ServiceSlug } from '@/src/data/pricing-data';

interface Props {
  params: {
    serviceSlug: ServiceSlug;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = defaultPricingData[params.serviceSlug];
  
  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.title} Pricing | Novic`,
    description: service.description,
    keywords: `${service.title}, pricing, plans, features, comparison`,
    openGraph: {
      title: `${service.title} Pricing | Novic`,
      description: service.description,
      type: 'website',
    },
  };
}

export async function generateStaticParams() {
  const slugs = getServiceSlugs();
  
  return slugs.map((slug) => ({
    serviceSlug: slug,
  }));
}

export default function ServicePricingPage({ params }: Props) {
  const service = defaultPricingData[params.serviceSlug];

  if (!service) {
    notFound();
  }

  return <PricingPage service={service} />;
}