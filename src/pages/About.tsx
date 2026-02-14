import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function About() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;
    setSent(true);
    setMessage("");

    setTimeout(() => {
      setSent(false);
      setOpen(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* HERO */}
      <section className="pt-32 pb-20 px-6 text-center bg-muted">
        <h1 className="text-5xl font-serif mb-6">About ClearClause</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          We're on a mission to make contracts understandable for everyone, not
          just lawyers.
        </p>
      </section>

      {/* STORY SECTION (same background as CTA) */}
      <section className="bg-muted px-6 pb-32 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif mb-8">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            ClearClause began as a student project at UW–Madison after we
            noticed how many students signed leases without fully understanding
            them. What started as a campus tool has grown into a platform
            helping renters, small business buyers, and property managers
            nationwide.
          </p>

          <p className="text-muted-foreground leading-relaxed">
            Our goal is simple: empower people with clarity, transparency, and
            accessible explanations — without replacing real legal advice.
          </p>
        </div>
      </section>

      {/* FOUNDERS SECTION (separate white section) */}
      <section className="bg-background py-32">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6">
          {/* Founder 1 */}
          <div className="bg-card border border-border rounded-2xl p-8 text-center shadow-sm">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mb-6" />
            <h3 className="text-xl font-semibold">Srijan Gupta</h3>
            <p className="text-muted-foreground mb-4">Co-Founder</p>
            <p className="text-sm text-muted-foreground">
              Passionate about leveraging technology to make legal documents
              accessible and understandable for everyone.
            </p>
          </div>

          {/* Founder 2 */}
          <div className="bg-card border border-border rounded-2xl p-8 text-center shadow-sm">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 mb-6" />
            <h3 className="text-xl font-semibold">Divij Kathuria</h3>
            <p className="text-muted-foreground mb-4">Co-Founder</p>
            <p className="text-sm text-muted-foreground">
              Focused on building intuitive AI systems that empower users to
              make informed decisions about their contracts.
            </p>
          </div>

          {/* Founder 3 */}
          <div className="bg-card border border-border rounded-2xl p-8 text-center shadow-sm">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-orange-500 to-red-500 mb-6" />
            <h3 className="text-xl font-semibold">Vedant Ladha</h3>
            <p className="text-muted-foreground mb-4">Co-Founder</p>
            <p className="text-sm text-muted-foreground">
              Dedicated to bridging the gap between complex legal language and
              everyday understanding.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION (same background as story) */}
      <section className="py-24 px-6 text-center bg-muted">
        <h2 className="text-4xl font-serif mb-6">
          Join us in making contracts clear
        </h2>
        <p className="text-muted-foreground mb-10">
          Whether you're a user, partner, or pilot participant, we'd love to
          hear from you.
        </p>

        <button
          onClick={() => setOpen(true)}
          className="bg-foreground text-white px-8 py-3 rounded-xl hover:opacity-90 transition"
        >
          Send Us Feedback
        </button>
      </section>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-card rounded-2xl shadow-xl w-full max-w-md p-8 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground text-xl"
            >
              ×
            </button>

            <h3 className="text-2xl font-semibold mb-6 text-center">
              Send Us Feedback
            </h3>

            {!sent ? (
              <>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your feedback here..."
                  className="w-full border border-border rounded-xl p-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-foreground"
                />

                <button
                  onClick={handleSend}
                  className="w-full mt-6 bg-foreground text-white py-3 rounded-xl hover:opacity-90 transition"
                >
                  Send Feedback
                </button>
              </>
            ) : (
              <div className="text-center text-lg font-medium">
                ✅ Message Sent!
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
