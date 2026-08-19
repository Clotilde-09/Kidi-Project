import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import SitterGallery from "@/components/SitterGallery";
import TrustCircle from "@/components/TrustCircle";
import CareerPath from "@/components/CareerPath";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <SitterGallery />
        <TrustCircle />
        <CareerPath />
      </main>
      <Footer />
    </div>
  );
}