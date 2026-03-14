import { motion } from "framer-motion";
import { Separator } from "../components/ui/separator";

const GROWTH_IMG = "https://images.unsplash.com/photo-1772408195534-8a080196dd51?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwyfHxqb3VybmFsaW5nJTIwd3JpdGluZyUyMG5vdGVib29rJTIwY2FsbSUyMG1pbmRmdWxuZXNzJTIwd2VsbG5lc3N8ZW58MHx8fHwxNzczNDc5MDE0fDA&ixlib=rb-4.1.0&q=85";

const areas = [
  {
    name: "Stress & Anxiety Relief",
    description: "Identify triggers, understand patterns, and build coping strategies through reflective journaling and mindfulness-based AI insights.",
  },
  {
    name: "Productivity & Focus",
    description: "Turn overwhelming to-do lists into prioritized action plans. Braindump's AI helps you focus on what actually matters.",
  },
  {
    name: "Relationships & Communication",
    description: "Process complex emotions around relationships. Gain clarity on recurring dynamics and set healthier boundaries.",
  },
  {
    name: "Personal Growth",
    description: "Track your emotional evolution over time. Discover blind spots, celebrate progress, and set meaningful goals.",
  },
  {
    name: "Wellness & Mindfulness",
    description: "Build a sustainable mindfulness practice. Your AI companion helps you stay grounded through daily check-ins and reflections.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function LifeAreas() {
  return (
    <section
      id="insights"
      data-testid="life-areas-section"
      className="bg-cream py-8 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left - Image & Label */}
          <div className="lg:col-span-3">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-sage" />
              <span className="text-xs font-body font-medium tracking-widest uppercase text-forest-light">
                Areas of Support
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="img-zoom rounded-xl overflow-hidden mb-4"
            >
              <img
                src={GROWTH_IMG}
                alt="Journal and notebook for personal growth"
                className="w-full h-48 lg:h-56 object-cover rounded-xl"
              />
            </motion.div>
            <p className="text-xs font-body text-gray-500 leading-relaxed">
              Our AI adapts to your unique thought patterns, providing personalized insights across every area of your life.
            </p>
          </div>

          {/* Center - Title */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="lg:col-span-4 flex flex-col justify-start"
          >
            <h2
              className="text-3xl sm:text-4xl lg:text-[40px] font-heading font-medium text-forest leading-[1.15]"
              data-testid="life-areas-headline"
            >
              Support for every part of your{" "}
              <em className="italic text-forest-light">mind</em>
            </h2>
          </motion.div>

          {/* Right - Area List */}
          <div className="lg:col-span-5">
            {areas.map((area, i) => (
              <motion.div
                key={area.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { delay: i * 0.08, duration: 0.5 },
                  },
                }}
              >
                <div className="py-4">
                  <h3 className="text-sm font-body font-semibold text-forest mb-1">
                    {area.name}
                  </h3>
                  <p className="text-xs font-body text-gray-500 leading-relaxed">
                    {area.description}
                  </p>
                </div>
                {i < areas.length - 1 && <Separator className="bg-gray-200" />}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
