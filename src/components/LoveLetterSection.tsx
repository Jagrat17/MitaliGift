import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const LoveLetterSection = () => {
  return (
    <section id="love-letter" className="py-24 px-4 relative">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <Heart className="w-8 h-8 text-accent mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold gold-shimmer">
            A Letter For You
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="sparkle-border rounded-2xl p-8 md:p-12 bg-card/50 backdrop-blur-sm"
        >
          <p className="text-foreground/90 leading-relaxed text-lg italic mb-6">
            My Dearest Guggi,
          </p>
          <p className="text-foreground/80 leading-relaxed mb-4">
            On this special day, I want you to know how incredibly lucky I feel
            to have you in my life. Your smile lights up my world, your laughter
            is my favorite melody, and your love makes every day worth
            celebrating.
          </p>
          <p className="text-foreground/80 leading-relaxed mb-4">
            You are the most beautiful soul I've ever known — inside and out.
            Every moment with you is a treasure, and I promise to spend every
            day making you feel as loved as you make me feel.
          </p>
          <p className="text-foreground/80 leading-relaxed mb-6">
            Happy Birthday, my love. Here's to many more years of laughter,
            adventures, and love together. You deserve all the happiness in the
            world. 💕
          </p>
          <p className="text-primary text-right text-lg italic">
            Forever yours ❤️
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default LoveLetterSection;
