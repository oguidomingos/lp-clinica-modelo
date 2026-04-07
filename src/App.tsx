import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import SocialProof from "./components/SocialProof";
import FAQ from "./components/FAQ";
import CTASection from "./components/CTASection";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <SocialProof />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
