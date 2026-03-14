import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { ArrowUpRight } from "lucide-react";

const PLAN_IMAGES = [
  "https://images.unsplash.com/photo-1599081595921-238c45c87bda?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwxfHxqb3VybmFsaW5nJTIwd3JpdGluZyUyMG5vdGVib29rJTIwY2FsbSUyMG1pbmRmdWxuZXNzJTIwd2VsbG5lc3N8ZW58MHx8fHwxNzczNDc5MDE0fDA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1762770665765-de232b512652?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwzfHxwZXJzb24lMjBwZWFjZWZ1bCUyMG1lZGl0YXRpb24lMjBvdXRkb29ycyUyMHdhbGtpbmclMjBuYXR1cmV8ZW58MHx8fHwxNzczNDc5MDA4fDA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1763970960573-6846570f4647?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwzfHxjYWxtJTIwbmF0dXJlJTIwc3VubGlnaHQlMjBmb3Jlc3QlMjBtb3JuaW5nJTIwbWlzdHxlbnwwfHx8fDE3NzM0NzkwMDJ8MA&ixlib=rb-4.1.0&q=85",
];

const plans = [
  {
    name: "Starter Plan",
    description:
      "Perfect if you're just beginning your journaling journey. Includes daily brain dumps, basic AI analysis, and gentle prompts to help you build a consistent reflection habit.",
    price: "$0/session",
    cta: "Start for free",
    features: "Daily journaling + basic insights",
    image: PLAN_IMAGES[0],
    imagePosition: "right",
  },
  {
    name: "Balanced Plan",
    description:
      "Ideal for building a regular practice with meaningful results. Our AI tracks emerging patterns across your entries, spotlighting recurring themes and emotional shifts over time.",
    price: "$16/month",
    cta: "Book a Session",
    features: "Weekly AI pattern recognition",
    image: PLAN_IMAGES[1],
    imagePosition: "left",
  },
  {
    name: "Ongoing Plan",
    description:
      "Designed for ongoing, full engagement. Your individual AI coach identifies long-term trends, adapts to your growth trajectory, and delivers comprehensive mental health summaries.",
    price: "$32/month",
    cta: "Book a Session",
    features: "Full AI coaching + monthly reports",
    image: PLAN_IMAGES[2],
    imagePosition: "right",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Plans() {
  return (
    <section id="pricing" data-testid="plans-section" className="bg-forest py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center mb-4"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-sage" />
            <span className="text-xs font-body font-medium tracking-widest uppercase text-sage/70">
              Plans & Accessibility
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-medium text-white leading-[1.15] max-w-xl mx-auto"
            data-testid="plans-headline"
          >
            Because support should <em className="italic text-sage">never</em> feel out of reach.
          </h2>
        </motion.div>
      </div>

      {/* Plan Cards */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-16 space-y-1">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { delay: i * 0.1, duration: 0.6 },
              },
            }}
            className={`grid md:grid-cols-2 gap-0 ${
              plan.imagePosition === "left" ? "" : ""
            }`}
            data-testid={`plan-card-${i}`}
          >
            {/* Text Content */}
            <div
              className={`p-8 lg:p-12 flex flex-col justify-center ${
                plan.imagePosition === "left" ? "md:order-2" : "md:order-1"
              }`}
            >
              <h3 className="text-2xl lg:text-3xl font-heading italic font-medium text-white mb-3">
                {plan.name}
              </h3>
              <p className="text-white/50 text-sm font-body leading-relaxed mb-6 max-w-md">
                {plan.description}
              </p>
              <div className="mb-6">
                <p className="text-xs font-body text-white/40 uppercase tracking-wider mb-1">
                  {plan.features}
                </p>
                <p className="text-xl font-heading font-medium text-white">{plan.price}</p>
              </div>
              <Button
                data-testid={`plan-cta-${i}`}
                className="rounded-full bg-transparent border border-white/20 text-white px-6 py-5 text-sm font-medium font-body hover:bg-white/10 transition-colors duration-300 w-fit flex items-center gap-2"
              >
                {plan.cta} <ArrowUpRight size={14} />
              </Button>
            </div>

            {/* Image */}
            <div
              className={`img-zoom overflow-hidden ${
                plan.imagePosition === "left" ? "md:order-1" : "md:order-2"
              }`}
            >
              <img
                src={plan.image}
                alt={plan.name}
                className="w-full h-64 md:h-full min-h-[300px] object-cover"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
