import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 px-6 hero-gradient">
      <div className="container mx-auto text-center max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
          Ready to understand your contracts?
        </h2>
        <p className="text-lg text-muted-foreground mb-10">
          Get started with a free account today.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button variant="hero" size="lg" className="rounded-full px-8 text-base">
            Upload Contract
          </Button>
          <Button variant="heroOutline" size="lg" className="rounded-full px-8 text-base">
            View Pricing
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
