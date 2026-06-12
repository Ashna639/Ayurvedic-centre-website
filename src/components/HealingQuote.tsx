import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HealingQuote() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const lotusScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.05, 0.95]);

  return (
    <section
      ref={containerRef}
      className="relative h-[45vh] min-h-[300px] w-full flex items-center justify-center overflow-hidden bg-[#4B3425] text-[#F9F5EC]"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 w-full h-[130%] top-[-15%] pointer-events-none z-0"
      >
        <div className="absolute top-[10%] left-[15%] w-64 h-64 rounded-full bg-gold-rich/10 blur-[80px]" />
        <div className="absolute bottom-[20%] right-[10%] w-80 h-80 rounded-full bg-gold-soft/10 blur-[100px]" />
        <div className="absolute top-1/2 left-[60%] w-48 h-48 rounded-full bg-gold-rich/5 blur-[60px]" />

        <div className="absolute top-[5%] right-[-5%] w-96 h-96 opacity-10 filter blur-[4px] rotate-45 text-[#F9F5EC] pointer-events-none">
          <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
            <path d="M50 0C60 20 80 40 100 50C80 60 60 80 50 100C40 80 20 60 0 50C20 40 40 20 50 0Z" />
          </svg>
        </div>
        <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 opacity-10 filter blur-[6px] -rotate-12 text-[#F9F5EC] pointer-events-none">
          <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
            <path d="M50 0C60 20 80 40 100 50C80 60 60 80 50 100C40 80 20 60 0 50C20 40 40 20 50 0Z" />
          </svg>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-[#4B3425]/40 via-transparent to-[#4B3425]/40" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center justify-center"
      >
        <motion.div
          style={{ scale: lotusScale }}
          className="mb-4 text-gold-soft"
        >
          <svg
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="w-14 h-14"
          >
            <path d="M50 80c10-18 24-25 32-42-20 4-30 20-32 42z" />
            <path d="M50 80c-10-18-24-25-32-42 20 4 30 20 32 42z" />
            <path d="M50 80c4-22 10-35 18-50-14 10-18 30-18 50z" />
            <path d="M50 80c-4-22-10-35-18-50 14 10 18 30 18 50z" />
            <path d="M50 80V25" />
            <path d="M25 80c10-8 20-10 25-10s15 2 25 10" />
            <circle cx="50" cy="18" r="1.5" className="fill-gold-soft" />
            <circle cx="38" cy="24" r="1" className="fill-gold-soft/80" />
            <circle cx="62" cy="24" r="1" className="fill-gold-soft/80" />
          </svg>
        </motion.div>

        <div className="text-gold-soft/30 font-serif-playfair text-7xl h-6 leading-none select-none pointer-events-none mb-1">
          &ldquo;
        </div>

        <h3 className="font-serif-cormorant text-2xl sm:text-3xl md:text-4xl font-light italic leading-relaxed text-[#F9F5EC] max-w-3xl tracking-wide px-4">
          True healing begins when nature and balance come together.
        </h3>

        <div className="text-gold-soft/30 font-serif-playfair text-7xl h-6 leading-none select-none pointer-events-none mt-4">
          &rdquo;
        </div>
      </motion.div>
    </section>
  );
}
