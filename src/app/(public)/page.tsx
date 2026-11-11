import { LandingCta, LandingFooter, LandingHero, LandingNav, LandingProduct, LandingWhy } from '@/widgets/Landing';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ls-night p-[clamp(6px,0.85vw,12px)] font-ls text-ls-ink">
      <LandingNav />
      <LandingHero />
      <LandingWhy />
      <LandingProduct />
      <LandingCta />
      <LandingFooter />
    </div>
  );
}
