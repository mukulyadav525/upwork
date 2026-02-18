import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutUsHome from "@/components/AboutUsHome";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServicesMarquee from "@/components/ServicesMarquee";
import OurExpertise from "@/components/OurExpertise";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <AboutUsHome />
      <WhyChooseUs />
      <ServicesMarquee />
      <OurExpertise />
      <Footer />
    </div>
  );
};

export default Index;
