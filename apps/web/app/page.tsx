import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { HomeNavbar } from '@/components/home/navbar';
import { HeroSection } from '@/components/home/hero-section';
import { AboutSection } from '@/components/home/about-section';
import { SolutionsSection } from '@/components/home/solutions-section';
import { HowItWorksSection } from '@/components/home/how-it-works';
import { CapabilitiesSection } from '@/components/home/capabilities-section';
import { SecuritySection } from '@/components/home/security-section';
import { FaqSection } from '@/components/home/faq-section';
import { CtaSection } from '@/components/home/cta-section';
import { HomeFooter } from '@/components/home/footer';

export default async function LandingPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HomeNavbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SolutionsSection />
        <HowItWorksSection />
        <CapabilitiesSection />
        <SecuritySection />
        <FaqSection />
        <CtaSection />
      </main>
      <HomeFooter />
    </div>
  );
}
