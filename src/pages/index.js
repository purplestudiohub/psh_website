import Layout from "@/components/Layout";
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import WhoWeHelp from "@/components/home/WhoWeHelp";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Clients from "@/components/sections/Clients";
import Pricing from "@/components/sections/Pricing";

export default function Home() {
  return (
    <Layout
      title="Purple Studio Hub — Social Media Management That Drives Real Growth"
      description="We help brands and personal brands build a powerful online presence with strategy-driven content, high-quality reels, and stunning Instagram feeds."
      path="/"
    >
      <Hero />
      <StatsBar />
      <WhyChooseUs />
      <About />
      <WhoWeHelp />
      <Work />
      <Clients />
      <Pricing />
    </Layout>
  );
}
