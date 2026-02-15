import { motion } from "framer-motion";
import { Cake, Heart } from "lucide-react";

const FooterSection = () => {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <Cake className="w-16 h-16 text-primary mx-auto mb-6" />

          <h2 className="text-4xl md:text-5xl font-bold gold-shimmer mb-6">
            Happy Birthday, Mitali!
          </h2>

          <p className="text-foreground/80 text-lg leading-relaxed mb-8 italic">
            May this year bring you endless joy, laughter, and all the love your 
            beautiful heart can hold. You make this world a better place just by being you. 🌟
          </p>

          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-accent fill-accent" />
            <span>for Mitali</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FooterSection;
