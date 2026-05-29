import { Hero } from '../hero';
import { Features } from '../features';
import { Potential } from '../potential';
import { Classroom } from '../classroom';
import { FunToLearn } from '../fun-to-learn';
import { DidYouKnow } from '../did-you-know';
import { SocialProof } from '../social-proof';
import { PricingSection } from '../pricing-cards';

// ----------------------------------------------------------------------
// Full landing page, modeled section-by-section on getepic.com/plans but
// rebranded to Jupilit (pink theme, Nunito, mobile-first).
// ----------------------------------------------------------------------

export function LandingView() {
  return (
    <>
      <Hero />
      <PricingSection id="pricing" tone="light" />
      <DidYouKnow />
      <Potential />
      <Features />
      <FunToLearn />
      <PricingSection tone="brand" />
      <SocialProof />
      <Classroom />
    </>
  );
}
