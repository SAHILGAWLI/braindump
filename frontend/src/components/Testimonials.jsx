import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const AVATARS = [
  "https://images.unsplash.com/photo-1758598304332-94b40ce7c7b4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMGhlYWRzaG90JTIwcHJvZmVzc2lvbmFsJTIwcGVyc29uJTIwc21pbGluZyUyMG5hdHVyYWx8ZW58MHx8fHwxNzczNDc5MDI1fDA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1675186914580-94356f7c012c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdCUyMGhlYWRzaG90JTIwcHJvZmVzc2lvbmFsJTIwcGVyc29uJTIwc21pbGluZyUyMG5hdHVyYWx8ZW58MHx8fHwxNzczNDc5MDI1fDA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1548544507-7de0e7a931d6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdCUyMGhlYWRzaG90JTIwcHJvZmVzc2lvbmFsJTIwcGVyc29uJTIwc21pbGluZyUyMG5hdHVyYWx8ZW58MHx8fHwxNzczNDc5MDI1fDA&ixlib=rb-4.1.0&q=85",
];

const testimonials = [
  {
    quote:
      "Through Braindump, I finally understood what was actually stressing me out. The AI turned chaos into a clear plan. I sleep better now knowing my thoughts are organized.",
    name: "Sofia",
    role: "Product Designer",
    avatar: AVATARS[0],
  },
  {
    quote:
      "I used to spend hours overthinking decisions. Braindump helped me see the patterns in my anxiety and gave me concrete steps to move forward. It's like therapy meets productivity.",
    name: "Marcus",
    role: "Startup Founder",
    avatar: AVATARS[1],
  },
  {
    quote:
      "The daily journaling habit changed everything for me. Having an AI that actually understands my recurring thoughts and suggests actionable next steps — it's incredibly empowering.",
    name: "Elena",
    role: "Teacher & Writer",
    avatar: AVATARS[2],
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section data-testid="testimonials-section" className="bg-cream py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Label */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-2 h-2 rounded-full bg-sage" />
          <span className="text-xs font-body font-medium tracking-widest uppercase text-forest-light">
            Stories & Community
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Quote */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-4">
              <span className="text-5xl font-heading text-forest/20">&ldquo;</span>
              <span className="text-xs font-body text-gray-400">
                {String(current + 1).padStart(2, "0")}/{String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-2xl sm:text-3xl lg:text-[36px] font-heading font-medium text-forest leading-[1.25] mb-8"
                data-testid="testimonial-quote"
              >
                {t.quote}
              </motion.blockquote>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={`name-${current}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-sm font-body text-gray-500"
                data-testid="testimonial-author"
              >
                &mdash; {t.name}, {t.role}
              </motion.p>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center gap-3 mt-8">
              <button
                data-testid="testimonial-prev"
                onClick={prev}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-forest hover:text-white hover:border-forest transition-colors duration-300"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                data-testid="testimonial-next"
                onClick={next}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-forest hover:text-white hover:border-forest transition-colors duration-300"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Avatar Image */}
          <div className="lg:col-span-5 flex justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={`avatar-${current}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="img-zoom rounded-2xl overflow-hidden"
              >
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-64 h-72 lg:w-80 lg:h-96 object-cover rounded-2xl"
                  data-testid="testimonial-avatar"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
