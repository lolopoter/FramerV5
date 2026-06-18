import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Impact from "@/components/Impact";
import Philosophy from "@/components/Philosophy";
import Programs from "@/components/Programs";
import HowItWorks from "@/components/HowItWorks";
import Stories from "@/components/Stories";
import AICoach from "@/components/AICoach";
import Ebook from "@/components/Ebook";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Impact />
      <Philosophy />
      <Programs />
      <HowItWorks />
      <Stories />
      <AICoach />
      <Ebook />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
