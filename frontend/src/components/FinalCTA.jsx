import { motion } from "framer-motion";
import { Button } from "../components/ui/button";

const CTA_BG = "https://images.unsplash.com/photo-1759164319026-334b9bcd2bcb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxyb2xsaW5nJTIwaGlsbHMlMjBsYW5kc2NhcGUlMjBzZXJlbmUlMjBncmVlbiUyMHBlYWNlZnVsJTIwc2NlbmljfGVufDB8fHx8MTc3MzQ3OTAxOXww&ixlib=rb-4.1.0&q=85";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function FinalCTA() {
  return (
    <section data-testid="final-cta-section" className="relative py-32 lg:py-44 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={CTA_BG}
          alt="Serene rolling green hills landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/40" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-3xl sm:text-4xl lg:text-5xl font-heading font-medium text-white leading-[1.15] mb-6"
          data-testid="final-cta-headline"
        >
          Take the <em className="italic text-sage">first step</em> toward clarity today.
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { delay: 0.2, duration: 0.6 } },
          }}
          className="text-white/70 text-base font-body leading-relaxed mb-10 max-w-lg mx-auto"
        >
          Your mind is carrying more than it needs to. Start journaling with Braindump
          and let AI transform your thoughts into clarity and action.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { delay: 0.4, duration: 0.6 } },
          }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button
            data-testid="final-cta-primary"
            className="rounded-full bg-cream text-forest px-8 py-6 text-base font-medium font-body hover:bg-white transition-colors duration-300"
          >
            Start Your First Brain Dump
          </Button>
          <Button
            data-testid="final-cta-secondary"
            variant="outline"
            className="rounded-full border-white/30 text-white px-8 py-6 text-base font-medium font-body hover:bg-white/10 transition-colors duration-300 bg-transparent"
          >
            See Demo
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
