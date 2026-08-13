import type { Metadata } from "next";
import { BRAND_NAME } from "@/components/modules/landing/config";
import { CtaSection } from "@/components/modules/landing/cta-section";
import { FaqSection } from "@/components/modules/landing/faq-section";
import { FeaturesSection } from "@/components/modules/landing/features-section";
import { HeroSection } from "@/components/modules/landing/hero-section";
import { MetricsSection } from "@/components/modules/landing/metrics-section";
import { PricingSection } from "@/components/modules/landing/pricing-section";
import { TestimonialsSection } from "@/components/modules/landing/testimonials-section";
import { WorkflowSection } from "@/components/modules/landing/workflow-section";
import { getCurrentSession } from "@/lib/auth/server";

export const metadata: Metadata = {
  title: `${BRAND_NAME} — Run your whole business from one place`,
  description:
    "Stock, orders, invoices and customers in one system your whole team can work in. Set up in minutes, no spreadsheets to reconcile.",
};

export default async function LandingPage() {
  const session = await getCurrentSession();
  const isAuthenticated = session !== null;

  return (
    <>
      <HeroSection isAuthenticated={isAuthenticated} />
      <FeaturesSection />
      <WorkflowSection />
      <MetricsSection />
      <TestimonialsSection />
      <PricingSection isAuthenticated={isAuthenticated} />
      <FaqSection />
      <CtaSection isAuthenticated={isAuthenticated} />
    </>
  );
}
