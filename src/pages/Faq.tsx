import { useState } from "react";
import Navbar from "@/components/Navbar";

type FAQItem = {
  question: string;
  answer: string;
};

const faqData: { section: string; items: FAQItem[] }[] = [
  {
    section: "General",
    items: [
      {
        question: "What is ClearClause?",
        answer:
          "ClearClause is an educational tool that helps you understand contracts by providing plain-English summaries with exact clause citations and neutral risk flags. It's designed for renters, students, SMB buyers, and property managers who need to review contracts quickly and effectively.",
      },
      {
        question: "Is ClearClause legal advice?",
        answer:
          "No. ClearClause is an educational tool, not a substitute for legal advice. We help you understand what's in your contract and identify areas that may warrant closer attention, but you should always consult a licensed attorney for legal guidance specific to your situation.",
      },
      {
        question: "Who is ClearClause for?",
        answer:
          "ClearClause is built for anyone reviewing contracts: students and renters evaluating leases, small business buyers reviewing vendor agreements, property managers standardizing lease reviews, and anyone who wants to understand contract terms before signing.",
      },
    ],
  },
  {
    section: "Privacy & Security",
    items: [
      {
        question: "What happens to my documents?",
        answer:
          "Documents are processed securely to generate summaries and risk analysis. We do not retain your documents by default.",
      },
      {
        question: "Is my data secure?",
        answer:
          "Yes. We use industry-standard encryption (TLS + AES-256) and secure infrastructure practices to protect your data.",
      },
      {
        question: "Do you use my documents to train AI models?",
        answer: "No. Your documents are not used to train public AI models.",
      },
    ],
  },
  {
    section: "Pricing & Plans",
    items: [
      {
        question: "Is there a free plan?",
        answer:
          "Yes. Our Free plan allows limited monthly document analysis with plain-English summaries and citation linking.",
      },
      {
        question: "What does Premium include?",
        answer:
          "Premium includes unlimited documents, advanced risk analysis, exports, collaboration tools, and priority support.",
      },
      {
        question: "Do you offer enterprise plans?",
        answer:
          "Yes. Enterprise plans include custom integrations, enhanced security controls, and dedicated support.",
      },
      {
        question: "Do you offer student discounts?",
        answer:
          "Yes. Students and educators receive 50% off Premium plans. Contact us with your .edu email for verification. ",
      },
    ],
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-serif mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about ClearClause
          </p>
        </div>

        {faqData.map((section, sIndex) => (
          <div key={sIndex} className="mb-16">
            <h2 className="text-2xl font-semibold mb-8">{section.section}</h2>

            <div className="space-y-4">
              {section.items.map((item, iIndex) => {
                const key = `${sIndex}-${iIndex}`;
                const isOpen = openIndex === key;

                return (
                  <div
                    key={key}
                    className="bg-card border border-border rounded-2xl transition-all"
                  >
                    <button
                      onClick={() => toggle(key)}
                      className="w-full text-left px-6 py-5 flex justify-between items-center"
                    >
                      <span className="font-medium">{item.question}</span>
                      <span className="text-muted-foreground">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="text-center mt-24">
          <h3 className="text-2xl font-semibold mb-4">Still have questions?</h3>
          <p className="text-muted-foreground mb-6">
            We're here to help. Reach out to our team and we'll get back to you
            shortly.
          </p>
        </div>
      </div>
    </div>
  );
}
