import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero";
import FeatureChips from "@/components/sections/feature-chips";
import LiveDemo from "@/components/sections/live-demo";
import WhyUs from "@/components/sections/why-us";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeatureChips />
        <LiveDemo />
        <WhyUs />
      </main>
      <Footer />
    </div>
  );
}
