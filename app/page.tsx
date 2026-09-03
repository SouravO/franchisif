"use client";

import HeroSection from "./HeroSection/page";
import DarkTransitionSection from "./DarkTransitionSection/page";
import WhoWeAreSection from "./WhoWeAreSection/page";
import FeatureShowcaseSection from "./FeatureShowcaseSection/page";
import MissionSection from "./MissionSection/page";
import FeaturesGridSection from "./FeaturesGridSection/page";
import FooterSection from "./FooterSection/page";
import WhyChooseFranchisify from "@/components/WhyChooseFranchisify";





export default function FranchisifyHome() {
  return (
    <main className="snap-container">
      <HeroSection />
      <DarkTransitionSection />
      <WhoWeAreSection />
      <FeatureShowcaseSection />
      <FeaturesGridSection />
      <MissionSection />
      <WhyChooseFranchisify />
      <FooterSection />
    </main>
  );
}
