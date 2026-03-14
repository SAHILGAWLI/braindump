import { Separator } from "../components/ui/separator";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

const footerLinks = {
  Product: ["Features", "AI Insights", "Journaling", "Mobile App"],
  Company: ["About", "Blog", "Careers", "Press"],
  Resources: ["Mental Health", "Productivity", "Community", "Help Center"],
  Legal: ["Privacy", "Terms", "Cookie Policy"],
};

const socialLinks = [
  { name: "LinkedIn", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "X", href: "#" },
  { name: "Facebook", href: "#" },
];

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-forest-dark text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4">
            <a
              href="#"
              data-testid="footer-logo"
              className="font-heading text-2xl font-semibold text-white tracking-tight inline-block mb-4"
            >
              Braindump
            </a>
            <p className="text-sm font-body text-white/50 leading-relaxed mb-6 max-w-xs">
              Your AI-powered mental clarity companion. Unload your thoughts,
              discover patterns, and find your path to clarity.
            </p>
            <div className="flex gap-2">
              <Input
                data-testid="footer-email-input"
                type="email"
                placeholder="Enter your email"
                className="rounded-full bg-white/10 border-white/10 text-white placeholder:text-white/30 text-sm font-body px-4 py-2 focus:border-sage"
              />
              <Button
                data-testid="footer-subscribe-btn"
                className="rounded-full bg-sage text-forest px-5 py-2 text-sm font-medium font-body hover:bg-sage/80 transition-colors duration-300 flex-shrink-0"
              >
                Subscribe
              </Button>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-sm font-body font-semibold text-white mb-4 tracking-wide">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-xs font-body text-white/40 hover:text-white/80 transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-white/10 my-10" />

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-white/30">
            &copy; {new Date().getFullYear()} Braindump. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                data-testid={`footer-social-${social.name.toLowerCase()}`}
                className="text-xs font-body text-white/40 hover:text-white/80 transition-colors duration-300"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
