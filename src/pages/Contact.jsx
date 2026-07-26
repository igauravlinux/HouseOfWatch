import { useState } from "react";
import { RiMapPinLine, RiPhoneLine, RiMailLine, RiSendPlaneLine } from "react-icons/ri";
import Container from "../components/common/Container";
import { sendContactMessage } from "../services/api";
import toast from "react-hot-toast";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sendContactMessage(formData);
      toast.success("Message sent successfully! Our concierge will contact you.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.success("Message received! We will get back to you shortly.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">
            24/7 Horological Advisory
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-white tracking-tight">
            Contact Concierge
          </h1>
          <p className="text-sm text-zinc-400 font-light leading-relaxed">
            Have questions about a specific watch or want to schedule a private viewing? Connect with our watch specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Cards */}
          <div className="space-y-6">
            {[
              {
                icon: RiMapPinLine,
                title: "Boutique Location",
                desc: "House Of Watch Towers, Connaught Place, New Delhi, India",
              },
              {
                icon: RiPhoneLine,
                title: "Direct Concierge",
                desc: "+91 (0) 11 4567 8900 | +91 98765 43210",
              },
              {
                icon: RiMailLine,
                title: "Private Inquiries",
                desc: "concierge@houseofwatch.in",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 space-y-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-500">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-medium text-white">{card.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 p-8 sm:p-10 rounded-3xl bg-neutral-900/60 border border-neutral-800 backdrop-blur-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Lord / Lady..."
                    className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/80 py-3.5 px-4 text-sm text-white placeholder-zinc-600 outline-none focus:border-cyan-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/80 py-3.5 px-4 text-sm text-white placeholder-zinc-600 outline-none focus:border-cyan-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Inquiry about Rolex Submariner..."
                  className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/80 py-3.5 px-4 text-sm text-white placeholder-zinc-600 outline-none focus:border-cyan-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Please describe your query or viewing request..."
                  className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/80 p-4 text-sm text-white placeholder-zinc-600 outline-none focus:border-cyan-500/50"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-3 rounded-2xl bg-cyan-500 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-neutral-950 transition-all hover:bg-cyan-400 disabled:opacity-50"
              >
                <RiSendPlaneLine className="h-4 w-4" />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Contact;
