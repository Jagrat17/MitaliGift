import { motion } from "framer-motion";
import { Clock, Star } from "lucide-react";

const memories = [
  { date: "The Beginning", title: "When We First Met", description: "The day that changed everything. One look, one smile, and I knew you were special." },
  { date: "First Date", title: "Our First Adventure", description: "Nervous butterflies, endless conversations, and the start of something beautiful." },
  { date: "The Moment", title: "When I Knew", description: "That one magical moment when I realized you were the one I wanted by my side forever." },
  { date: "Together", title: "Building Our Story", description: "Every laugh, every late-night talk, every little moment that made us — us." },
  { date: "Today", title: "Your Special Day", description: "Celebrating the most amazing person. Happy Birthday, Mitali! 🎂" },
];

const TimelineSection = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Clock className="w-8 h-8 text-accent mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold gold-shimmer">Our Timeline</h2>
        </motion.div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-primary/30" />

          {memories.map((memory, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`relative mb-12 pl-16 md:pl-0 md:w-1/2 ${
                i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
              }`}
            >
              {/* Dot - mobile: left side, desktop: center */}
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-primary border-2 border-background z-10 flex items-center justify-center left-[14px] md:left-auto ${
                i % 2 === 0 ? "md:-right-[10px]" : "md:-left-[10px]"
              }`}>
                <Star className="w-3 h-3 text-primary-foreground" />
              </div>

              <div className="sparkle-border rounded-xl p-5 bg-card/50 backdrop-blur-sm">
                <span className="text-primary text-sm font-medium tracking-wider uppercase">{memory.date}</span>
                <h3 className="text-xl font-bold text-foreground mt-1 mb-2">{memory.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{memory.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
