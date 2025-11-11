import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pricingData } from '@/src/data/pricing';
import PricingPage from '@/src/components/pricing/PricingPage';

interface Props {
  params: {
    serviceSlug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = pricingData[params.serviceSlug];
  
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
  return Object.keys(pricingData).map((slug) => ({
    serviceSlug: slug,
  }));
}

export default function ServicePricingPage({ params }: Props) {
  const service = pricingData[params.serviceSlug];

  if (!service) {
    notFound();
  }

  return <PricingPage service={service} />;
}