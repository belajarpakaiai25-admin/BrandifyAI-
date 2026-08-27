import { Hero } from "@/components/hero";
import { FeatureStrip } from "@/components/home/feature-strip";
import { ProductShowcase } from "@/components/home/product-showcase";
import { CtaSection } from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureStrip />
      <ProductShowcase />
      <CtaSection />
    </>
  );
}
