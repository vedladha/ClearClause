import { FileText, Shield, CheckCircle } from "lucide-react";

const features = [
  {
    icon: FileText,
    iconClass: "text-icon-blue bg-blue-50",
    title: "Citations on Every Bullet",
    description:
      "Every summary point links to exact clause spans in your original document.",
  },
  {
    icon: Shield,
    iconClass: "text-icon-teal bg-teal-50",
    title: "Privacy & No Default Retention",
    description:
      "TLS + AES-256 encryption. No default data retention. GDPR/CCPA compliant.",
  },
  {
    icon: CheckCircle,
    iconClass: "text-icon-purple bg-purple-50",
    title: "Educational, Not Legal Advice",
    description:
      "Neutral risk flags help you ask better questions. Always consult a licensed attorney.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-28 px-6 bg-background">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-16 max-w-6xl mx-auto text-center">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col items-center space-y-6">
              {/* ICON */}
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center ${f.iconClass}`}
              >
                <f.icon className="w-7 h-7" />
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-serif font-semibold min-h-[60px] flex items-center justify-center">
                {f.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-muted-foreground leading-relaxed max-w-xs">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
