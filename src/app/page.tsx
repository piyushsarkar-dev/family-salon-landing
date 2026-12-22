import { FaqSection } from "@/custom-ui/FaqSection";
import { FooterSection } from "@/custom-ui/FooterSection";
import { PriceListSection } from "@/custom-ui/PriceListSection";
import { ServicesSection } from "@/custom-ui/ServicesSection";
import { SiteHeader } from "@/custom-ui/SiteHeader";
import { StorySection } from "@/custom-ui/StorySection";
import { WalkHero } from "@/custom-ui/WalkHero";

const Page = () => {
  return (
    <section className="relative w-full bg-[#0F141E]">
      <SiteHeader />
      <WalkHero />
      <StorySection />
      <ServicesSection />
      <PriceListSection />
      <FaqSection />
      <FooterSection />
    </section>
  );
};

export default Page;
