import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";

export default function Pricing() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />

      <div className="px-6 py-32">
        {/* SECTION TITLE */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-serif mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-muted-foreground">
            Choose the plan that fits your needs. Cancel anytime.
          </p>
        </div>

        {/* PRICING CARDS */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          {/* FREE */}
          <div className="bg-card border border-border rounded-2xl p-10 shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Free</h2>

            <div className="mb-6">
              <span className="text-5xl font-bold">$0</span>
              <span className="ml-2 text-muted-foreground">forever</span>
            </div>

            <p className="text-muted-foreground mb-8">
              Perfect for individuals reviewing occasional contracts.
            </p>

            <button className="w-full bg-foreground text-white py-3 rounded-xl hover:opacity-90 transition">
              Get Started
            </button>

            <ul className="mt-8 space-y-4 text-muted-foreground">
              <li>✓ 5 documents per month</li>
              <li>✓ Plain-English summaries</li>
              <li>✓ Citation linking</li>
              <li>✓ Basic risk flags</li>
              <li>✓ PDF export</li>
              <li>✓ Community support</li>
            </ul>
          </div>

          {/* PREMIUM */}
          <div className="bg-foreground text-background rounded-2xl p-10 shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Premium</h2>

            <div className="mb-6">
              <span className="text-5xl font-bold">$9.99</span>
              <span className="ml-2 opacity-80">per month</span>
            </div>

            <p className="opacity-80 mb-8">
              For professionals and teams who need unlimited access.
            </p>

            <button className="w-full bg-background text-foreground py-3 rounded-xl hover:opacity-90 transition">
              Start Free Trial
            </button>

            <ul className="mt-8 space-y-4 opacity-90">
              <li>✓ Unlimited documents</li>
              <li>✓ Plain-English summaries</li>
              <li>✓ Citation linking</li>
              <li>✓ Advanced risk analysis</li>
              <li>✓ PDF & Markdown export</li>
              <li>✓ Contract diff comparison</li>
              <li>✓ Team collaboration (up to 5 seats)</li>
              <li>✓ Priority support</li>
              <li>✓ API access</li>
            </ul>
          </div>
        </div>

        {/* ENTERPRISE */}
        <div className="max-w-4xl mx-auto mt-24 border border-border rounded-2xl p-12 text-center bg-card">
          <h2 className="text-3xl font-serif mb-6">Enterprise Solutions</h2>

          <p className="text-muted-foreground mb-10">
            For property management companies, universities, and organizations
            needing custom integrations, advanced security, and dedicated
            support.
          </p>

          <div className="flex justify-center">
            <Link to="/contact">
              <button className="bg-foreground text-white px-6 py-3 rounded-xl hover:opacity-90 transition">
                Contact Sales
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
