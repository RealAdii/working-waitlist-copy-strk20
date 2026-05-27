import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import TechnicalPaper from "@/components/TechnicalPaper";
import BitcoinSection from "@/components/BitcoinSection";
import SignupSection from "@/components/SignupSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ backgroundColor: "#0d0d0d", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <HowItWorks />
      <TechnicalPaper />
      <BitcoinSection />
      <SignupSection />
      <Footer />
    </main>
  );
}
