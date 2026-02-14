import UploadZone from "@/components/UploadZone";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import AudienceSection from "@/components/AudienceSection";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero with upload */}
      <section className="hero-gradient pt-32 pb-20 px-6">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
            Understand any contract in minutes.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Plain-English summaries with exact clause citations and neutral risk
            flags.
          </p>
          <UploadZone />
        </div>
      </section>
      <FeaturesSection />
      <HowItWorksSection />
      <AudienceSection />
      <CTASection />
    </div>
  );
};

export default Index;
