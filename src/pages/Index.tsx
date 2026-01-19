import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Actions from "@/components/landing/Actions";
import Donate from "@/components/landing/Donate";
import Volunteer from "@/components/landing/Volunteer";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Actions />
      <Donate />
      <Volunteer />
      <Footer />
    </div>
  );
};

export default Index;
