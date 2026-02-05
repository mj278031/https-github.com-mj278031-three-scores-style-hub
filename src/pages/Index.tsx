import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programmes from "@/components/Programmes";
import Journey from "@/components/Journey";
import Donate from "@/components/Donate";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Programmes />
      <Journey />
      <Donate />
      <Footer />
    </main>
  );
};

export default Index;