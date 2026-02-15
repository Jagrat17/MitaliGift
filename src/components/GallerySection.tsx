import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X } from "lucide-react";
import firstDate from "../assets/firstDate.jpeg.jpeg";
import firstTrip from "../assets/firstTrip.jpeg.jpeg";
import celebrating from "../assets/celebrating.jpeg.jpeg";
import justus from "../assets/justus.jpeg.jpeg";
import favMomement from "../assets/moment.jpeg.jpeg";
import firstAdv from "../assets/firstAdv.jpeg.jpeg";

const photos = [
  { id: 1, label: "Our First Date", image: firstDate },
  { id: 2, label: "That Special Trip", image: firstTrip },
  { id: 3, label: "Celebrating Together", image: celebrating },
  { id: 4, label: "Just Us", image: justus },
  { id: 5, label: "My Favorite Moment", image: favMomement },
  { id: 6, label: "Adventures Together", image: firstAdv },
];

const GallerySection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <Camera className="w-8 h-8 text-accent mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold gold-shimmer">
            Our Memories
          </h2>
          <p className="text-muted-foreground mt-3">Click to view</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelected(photo.id)}
              className="aspect-square sparkle-border rounded-xl bg-secondary/50 flex flex-col items-center justify-center cursor-pointer hover:bg-secondary/80 transition-colors group p-4"
            >
              <Camera className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors mb-3" />

              <span className="text-center text-sm md:text-base text-muted-foreground group-hover:text-foreground transition-colors">
                {photo.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="sparkle-border rounded-2xl bg-card p-8 max-w-lg w-full text-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-6 h-6" />
                </button>
                <img
                  src={photos.find((p) => p.id === selected)?.image}
                  alt="Selected"
                  className="w-full max-h-[70vh] object-contain rounded-xl"
                />

                <p className="text-muted-foreground text-sm mt-4">
                  {photos.find((p) => p.id === selected)?.label}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default GallerySection;
