import Header from "@/components/Header";
import Team from "@/components/Team";
import Footer from "@/components/Footer";

const TeamPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-24">
        <Team />
      </div>
      <Footer />
    </div>
  );
};

export default TeamPage;
