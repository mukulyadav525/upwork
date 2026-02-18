import Header from "@/components/Header";
import OurExpertise from "@/components/OurExpertise";
import Footer from "@/components/Footer";

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-24">
        <OurExpertise />
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;
