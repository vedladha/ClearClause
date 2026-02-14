import Navbar from "@/components/Navbar";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-12">
        {/* LEFT: FORM */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
          <h2 className="text-3xl font-serif mb-8">Send us a message</h2>

          <div className="space-y-6">
            <div>
              <label className="block mb-2 font-medium">Name</label>
              <input className="w-full border border-border rounded-xl p-3 bg-background" />
            </div>

            <div>
              <label className="block mb-2 font-medium">Email</label>
              <input className="w-full border border-border rounded-xl p-3 bg-background" />
            </div>

            <div>
              <label className="block mb-2 font-medium">Subject</label>
              <input className="w-full border border-border rounded-xl p-3 bg-background" />
            </div>

            <div>
              <label className="block mb-2 font-medium">Message</label>
              <textarea className="w-full border border-border rounded-xl p-3 h-32 bg-background" />
            </div>

            <button className="bg-foreground text-white px-6 py-3 rounded-xl hover:opacity-90 transition">
              Send Message
            </button>
          </div>
        </div>

        {/* RIGHT SIDE INFO */}
        <div className="space-y-8">
          <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl font-semibold mb-4">Email Us</h3>
            <p className="text-muted-foreground">
              For general inquiries, support, or feedback:
            </p>
            <p className="mt-2 font-medium">support@clearclause.net</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl font-semibold mb-4">Response Time</h3>
            <p className="text-muted-foreground">
              We typically respond within 24 hours on business days. Premium
              users receive priority response.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
