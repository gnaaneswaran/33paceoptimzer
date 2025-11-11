import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero";
import FeatureChips from "@/components/sections/feature-chips";
import WhyUs from "@/components/sections/why-us";
import Footer from "@/components/layout/footer";
import TelemetryInsights from "@/components/sections/telemetry-insights";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeatureChips />
        <WhyUs />
        <TelemetryInsights />
      </main>
      <Footer />
    </div>
  );
}
