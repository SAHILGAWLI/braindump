import { motion } from "framer-motion";
import { Separator } from "../components/ui/separator";

const PERSON_IMG = "https://images.unsplash.com/photo-1762183994063-b164870fb023?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHxwZXJzb24lMjBwZWFjZWZ1bCUyMG1lZGl0YXRpb24lMjBvdXRkb29ycyUyMHdhbGtpbmclMjBuYXR1cmV8ZW58MHx8fHwxNzczNDc5MDA4fDA&ixlib=rb-4.1.0&q=85";

const stats = [
  { number: "10k+", label: "Thoughts dumped" },
  { number: "200+", label: "Insights generated" },
  { number: "24/7", label: "AI reflection" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function ProblemValue() {
  return (
    <section
      id="product"
      data-testid="problem-value-section"
      className="bg-cream py-24 lg:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-2 h-2 rounded-full bg-sage" />
          <span className="text-xs font-body font-medium tracking-widest uppercase text-forest-light">
            About Braindump
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Content */}
          <div>
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-medium text-forest leading-[1.15] mb-6"
              data-testid="problem-headline"
            >
              Because your mind <em className="italic text-forest-light">deserves</em> calm attention, understanding, and the same dedication we give to every other part of our well-being.
            </motion.h2>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="text-base font-body text-gray-600 leading-relaxed mb-12 max-w-lg"
            >
              We carry a hundred unfinished thoughts, open loops, and silent worries 
              every day. Braindump gives your mind a place to let go — and an AI that 
              makes sense of the mess, so you don't have to.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="flex items-start gap-8 lg:gap-12"
              data-testid="stats-row"
            >
              {stats.map((stat, i) => (
                <div key={stat.label} className="flex items-start gap-8">
                  <div>
                    <p className="text-3xl lg:text-4xl font-heading font-medium text-forest">
                      {stat.number}
                    </p>
                    <p className="text-xs font-body text-gray-500 mt-1">{stat.label}</p>
                  </div>
                  {i < stats.length - 1 && (
                    <Separator orientation="vertical" className="h-12 bg-gray-300" />
                  )}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="img-zoom rounded-xl overflow-hidden"
            data-testid="problem-image"
          >
            <img
              src={PERSON_IMG}
              alt="Person walking peacefully on a sunlit path"
              className="w-full h-[400px] lg:h-[520px] object-cover rounded-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
