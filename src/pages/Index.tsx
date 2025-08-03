import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ContentSections } from "@/components/ContentSections";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ContentSections />
      <Footer />
    </div>
  );
};

export default Index;
