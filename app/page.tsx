import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Clients from "@/components/Clients";
import EnterpriseEdge from "@/components/EnterpriseEdge";
import CAT from "@/components/CAT";
import HowItWorks from "@/components/HowItWorks";
import FAQs from "@/components/FAQs";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Clients />
      <EnterpriseEdge />
      <CAT />
      <HowItWorks />
      <FAQs />
      <Testimonials />
      <CTABanner />
      <Footer />
    </main>
  );
}