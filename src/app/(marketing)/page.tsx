import { Hero } from "@/components/landing/Hero";
import { SocialProof } from "@/components/landing/SocialProof";
import { ValueProposition } from "@/components/landing/ValueProposition";
import { ProfilePreviews } from "@/components/landing/ProfilePreviews";
import { Testimonials } from "@/components/landing/Testimonials";
import { FeatureSection } from "@/components/landing/FeatureSection";
import { CTASection } from "@/components/landing/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <ValueProposition />
      <ProfilePreviews />
      <Testimonials />
      <FeatureSection />
      <CTASection />
    </>
  );
}
