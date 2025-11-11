import Hero from '@/src/components/homepage/Hero';
import Services from '@/src/components/homepage/Services';
import Features from '@/src/components/homepage/Features';
import PricingSection from '@/src/components/homepage/PricingSection';
import Testimonials from '@/src/components/homepage/Testimonials';
import Contact from '@/src/components/homepage/Contact';
import Footer from '@/src/components/homepage/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <Features />
      <PricingSection />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}