import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";

const surprises = [
  { id: 1, message: "You're the most beautiful person I know 💖" },
  { id: 2, message: "I promise to always make you laugh 😂" },
  { id: 3, message: "One surprise date — anywhere you want! 🌟" },
  { id: 4, message: "You deserve the world and more 🌍" },
  { id: 5, message: "A movie marathon night, your pick! 🎬" },
  { id: 6, message: "I love you more every single day ❤️" },
];

const ScratchCard = ({ surprise }: { surprise: typeof surprises[0] }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const scratchedRef = useRef(0);

  const getPos = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const initCanvas = useCallback((canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    canvasRef.current = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);

    // Gold gradient overlay
    const grad = ctx.createLinearGradient(0, 0, canvas.offsetWidth, canvas.offsetHeight);
    grad.addColorStop(0, "hsl(43, 72%, 45%)");
    grad.addColorStop(0.5, "hsl(43, 80%, 65%)");
    grad.addColorStop(1, "hsl(43, 72%, 50%)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

    // Text
    ctx.fillStyle = "hsl(345, 30%, 8%)";
    ctx.font = "bold 14px 'Playfair Display', serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ Scratch Me! ✨", canvas.offsetWidth / 2, canvas.offsetHeight / 2 + 5);
  }, []);

  const scratch = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e, canvas);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
    scratchedRef.current += 1;
    if (scratchedRef.current > 40) setRevealed(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative sparkle-border rounded-xl overflow-hidden bg-card/50 aspect-[4/3] flex items-center justify-center"
    >
      {/* Hidden message */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <p className={`text-center text-foreground font-medium text-sm md:text-base transition-opacity duration-500 ${revealed ? 'opacity-100' : 'opacity-40'}`}>
          {surprise.message}
        </p>
      </div>

      {/* Scratch overlay */}
      {!revealed && (
        <canvas
          ref={initCanvas}
          className="absolute inset-0 w-full h-full cursor-pointer z-10 touch-none"
          onMouseDown={() => setIsScratching(true)}
          onMouseUp={() => setIsScratching(false)}
          onMouseLeave={() => setIsScratching(false)}
          onMouseMove={(e) => isScratching && scratch(e)}
          onTouchStart={() => setIsScratching(true)}
          onTouchEnd={() => setIsScratching(false)}
          onTouchMove={(e) => scratch(e)}
        />
      )}

      {revealed && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-2"
        >
          <Sparkles className="w-5 h-5 text-primary" />
        </motion.div>
      )}
    </motion.div>
  );
};

const ScratchCardSection = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <Gift className="w-8 h-8 text-accent mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold gold-shimmer">Surprise Cards</h2>
          <p className="text-muted-foreground mt-3">Scratch each card to reveal a hidden surprise! 🎴</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {surprises.map((s) => (
            <ScratchCard key={s.id} surprise={s} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScratchCardSection;
