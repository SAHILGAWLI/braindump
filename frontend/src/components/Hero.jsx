import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Brain, Notebook, Sparkles, CheckCircle } from "lucide-react";

const HERO_BG = "https://images.unsplash.com/photo-1761342352872-d50e9b69ebf2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwxfHxjYWxtJTIwbmF0dXJlJTIwc3VubGlnaHQlMjBmb3Jlc3QlMjBtb3JuaW5nJTIwbWlzdHxlbnwwfHx8fDE3NzM0NzkwMDJ8MA&ixlib=rb-4.1.0&q=85";

const features = [
  { icon: Brain, text: "Dump everything in your head" },
  { icon: Sparkles, text: "AI analyzes patterns" },
  { icon: Notebook, text: "Get daily insights" },
  { icon: CheckCircle, text: "Receive actionable to-do lists" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Calm nature scene with sunlight filtering through trees"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest-dark/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <motion.p
              initial="hidden"
              animate="visible"
              custom={0}
              variants={fadeUp}
              className="text-sage text-sm font-body font-medium tracking-widest uppercase mb-6"
            >
              AI-Powered Mental Clarity
            </motion.p>

            <motion.h1
              initial="hidden"
              animate="visible"
              custom={1}
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-medium text-white leading-[1.1] mb-8"
              data-testid="hero-headline"
            >
              Your journey to{" "}
              <em className="italic text-sage">clarity</em>{" "}
              starts with Braindump.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={2}
              variants={fadeUp}
              className="text-white/70 text-base lg:text-lg font-body leading-relaxed mb-8 max-w-lg"
            >
              Unload your thoughts freely. Our AI finds the patterns, emotions,
              and priorities hidden in the noise — and gives you a clear path
              forward.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={3}
              variants={fadeUp}
              className="space-y-3 mb-10"
            >
              {features.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-sage" />
                  </div>
                  <span className="text-white/80 text-sm font-body">{text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={4}
              variants={fadeUp}
              className="flex flex-wrap gap-4"
            >
              <Button
                data-testid="hero-primary-cta"
                className="rounded-full bg-cream text-forest px-8 py-6 text-base font-medium font-body hover:bg-white transition-colors duration-300"
              >
                Start Your First Dump
              </Button>
              <Button
                data-testid="hero-secondary-cta"
                variant="outline"
                className="rounded-full border-white/30 text-white px-8 py-6 text-base font-medium font-body hover:bg-white/10 transition-colors duration-300 bg-transparent"
              >
                See How It Works
              </Button>
            </motion.div>
          </div>

          {/* Right - Journal UI Mock */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>
              <div className="space-y-3">
                <p className="text-white/50 text-xs font-body uppercase tracking-wider">Today's Brain Dump</p>
                <p className="text-white/80 text-sm font-body leading-relaxed">
                  I've been feeling overwhelmed with work deadlines, the house is a mess,
                  and I haven't called my parents in weeks. I keep putting off that side
                  project I was excited about. Need to figure out health insurance by Friday...
                </p>
                <div className="separator-line" />
                <p className="text-sage text-xs font-body uppercase tracking-wider flex items-center gap-2">
                  <Sparkles size={12} /> AI Insights
                </p>
                <div className="space-y-2">
                  <div className="bg-white/5 rounded-lg px-3 py-2">
                    <p className="text-white/70 text-xs font-body">Pattern: Work stress bleeding into personal life</p>
                  </div>
                  <div className="bg-white/5 rounded-lg px-3 py-2">
                    <p className="text-white/70 text-xs font-body">Priority: Health insurance deadline (urgent)</p>
                  </div>
                  <div className="bg-white/5 rounded-lg px-3 py-2">
                    <p className="text-white/70 text-xs font-body">Action: Call parents tonight (5 min)</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
