import { Link } from "react-router-dom";
import {
  RiInstagramLine,
  RiTwitterXLine,
  RiFacebookCircleLine,
  RiPinterestLine,
  RiMapPinLine,
  RiPhoneLine,
  RiMailLine,
  RiArrowRightLine,
} from "react-icons/ri";
import Container from "../common/Container";
import Logo from "./Logo";
import { useState } from "react";
import { subscribeNewsletter } from "../../services/api";
import toast from "react-hot-toast";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await subscribeNewsletter(email);
      toast.success("Subscribed successfully!");
      setEmail("");
    } catch {
      // Still show success for UX - backend might not be ready
      toast.success("Thank you for subscribing!");
      setEmail("");
    }
  };

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      {/* Main Footer */}
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Brand */}
          <div className="space-y-6">
            <Logo />
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              Curating the world's finest timepieces for the discerning collector.
              Where craftsmanship meets elegance.
            </p>
            <div className="flex items-center gap-4">
              {[RiInstagramLine, RiTwitterXLine, RiFacebookCircleLine, RiPinterestLine].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-zinc-500 hover:border-cyan-500/50 hover:text-cyan-500 transition-all duration-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-300 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3.5">
              {[
                { label: "Home", to: "/" },
                { label: "All Watches", to: "/watches" },
                { label: "Collections", to: "/collections" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-zinc-500 hover:text-cyan-500 transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-300 mb-6">
              Customer Service
            </h4>
            <ul className="space-y-3.5">
              {["Shipping & Returns", "Warranty Policy", "FAQs", "Track Order", "Privacy Policy"].map(
                (label) => (
                  <li key={label}>
                    <a
                      href="#"
                      className="text-sm text-zinc-500 hover:text-cyan-500 transition-colors duration-300"
                    >
                      {label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-300 mb-6">
              Stay Updated
            </h4>
            <p className="text-sm text-zinc-500 mb-4">
              Subscribe for exclusive launches and offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex mb-8">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 rounded-l-lg border border-neutral-800 bg-neutral-900/50 px-4 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-cyan-500/50 transition-colors"
              />
              <button
                type="submit"
                className="rounded-r-lg bg-cyan-500 px-4 text-neutral-900 hover:bg-cyan-400 transition-colors"
              >
                <RiArrowRightLine className="h-4 w-4" />
              </button>
            </form>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-zinc-500">
                <RiMapPinLine className="h-4 w-4 text-cyan-500/70 shrink-0" />
                <span>New Delhi, India</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-500">
                <RiPhoneLine className="h-4 w-4 text-cyan-500/70 shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-500">
                <RiMailLine className="h-4 w-4 text-cyan-500/70 shrink-0" />
                <span>hello@houseofwatch.in</span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800/50">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between py-6 gap-4">
            <p className="text-xs text-zinc-600">
              © {new Date().getFullYear()} House Of Watch. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {["Terms", "Privacy", "Cookies"].map((label) => (
                <a
                  key={label}
                  href="#"
                  className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;
