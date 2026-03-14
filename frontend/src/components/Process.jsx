import { motion } from "framer-motion";
import { Button } from "../components/ui/button";

const PROCESS_BG = "https://images.unsplash.com/photo-1765890645919-72c150f2030b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwyfHxjYWxtJTIwbmF0dXJlJTIwc3VubGlnaHQlMjBmb3Jlc3QlMjBtb3JuaW5nJTIwbWlzdHxlbnwwfHx8fDE3NzM0NzkwMDJ8MA&ixlib=rb-4.1.0&q=85";

const steps = [
  {
    number: "01",
    title: "Dump Your Thoughts",
    description:
      "Write freely without structure. No grammar rules, no judgment. Just you and the blank page. Let your mind wander and capture every thought that surfaces.",
  },
  {
    number: "02",
    title: "AI Finds Patterns",
    description:
      "Braindump analyzes emotions, recurring themes, and priorities. Our AI identifies what's weighing on you the most and connects the dots you might miss.",
  },
  {
    number: "03",
    title: "Act With Clarity",
    description:
      "Get a focused to-do list and personalized insights. Transform mental clutter into clear, manageable action steps you can start on right away.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Process() {
  return (
    <section
      id="process"
      data-testid="process-section"
      className="relative py-24 lg:py-36 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={PROCESS_BG}
          alt="Misty forest background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-right mb-16 lg:mb-20 max-w-2xl ml-auto"
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-medium text-white leading-[1.15]"
            data-testid="process-headline"
          >
            A clear, simple process designed to{" "}
            <em className="italic text-sage">connect</em> you with the right care.
          </h2>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: i * 0.15, duration: 0.6 },
                },
              }}
              className="glass-card rounded-2xl p-8 lg:p-10 hover:bg-white/10 transition-colors duration-500"
              data-testid={`process-step-${step.number}`}
            >
              <span className="text-sage/60 text-sm font-body font-medium tracking-wider">
                {step.number}
              </span>
              <h3 className="text-xl lg:text-2xl font-heading font-medium text-white mt-3 mb-4">
                {step.title}
              </h3>
              <p className="text-white/60 text-sm font-body leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center"
        >
          <Button
            data-testid="process-cta-button"
            className="rounded-full bg-cream text-forest px-8 py-6 text-base font-medium font-body hover:bg-white transition-colors duration-300"
          >
            Book A Session
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
