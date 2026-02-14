const audiences = [
  {
    emoji: "🎓",
    title: "Students & Renters",
    description: "Review leases, housing agreements, and terms of service before you sign.",
  },
  {
    emoji: "💼",
    title: "SMB Buyers",
    description: "Evaluate vendor contracts, SaaS agreements, and service terms with confidence.",
  },
  {
    emoji: "🏢",
    title: "Property Managers",
    description: "Standardize lease reviews for campus housing and multi-unit properties.",
  },
];

const AudienceSection = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-16">Built for everyone</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {audiences.map((a) => (
            <div key={a.title} className="bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow">
              <span className="text-4xl mb-4 block">{a.emoji}</span>
              <h3 className="text-lg font-bold text-foreground mb-2">{a.title}</h3>
              <p className="text-muted-foreground">{a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;
