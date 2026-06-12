import { motion } from "framer-motion";

export default function Hero() {
  const handleScrollToTreatments = () => {
    const element = document.querySelector("#treatments");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const leaves = [
    { id: 1, x: "12%", y: "22%", delay: 0, size: 24, rotate: 15, duration: 9 },
    { id: 2, x: "85%", y: "18%", delay: 1, size: 34, rotate: 45, duration: 11 },
    { id: 3, x: "75%", y: "70%", delay: 2, size: 22, rotate: -25, duration: 10 },
    { id: 4, x: "10%", y: "65%", delay: 1.5, size: 26, rotate: 30, duration: 12 },
  ];

  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* Immersive Full-Bleed Background Image */}
      <img
        src="/images/hero-resort-sanctuary.png"
        alt="Tranquil infinity pool at a luxury Ayurvedic resort in Kerala"
        className="absolute inset-0 w-full h-full object-cover z-0 select-none pointer-events-none"
      />

      {/* Luxury Color-Blended Double Overlay Mask */}
      <div className="absolute inset-0 bg-gradient-to-b from-brown-dark/70 via-brown-dark/35 to-brown-dark/70 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-black/15 z-10 pointer-events-none" />

      {/* Large Sacred Lotus Watermark (Faintly overlaid on background sky) */}
      <motion.div
        className="absolute w-[600px] h-[600px] text-[#F9F5EC]/[0.025] pointer-events-none select-none z-10 left-[35%] top-[10%]"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.6" className="w-full h-full">
          <path d="M50 80c10-18 24-25 32-42-20 4-30 20-32 42z" />
          <path d="M50 80c-10-18-24-25-32-42 20 4 30 20 32 42z" />
          <path d="M50 80c4-22 10-35 18-50-14 10-18 30-18 50z" />
          <path d="M50 80c-4-22-10-35-18-50 14 10 18 30 18 50z" />
          <path d="M50 80V25" />
          <path d="M25 80c10-8 20-10 25-10s15 2 25 10" />
        </svg>
      </motion.div>

      {/* Floating Organic Leaf Animations */}
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute text-[#F9F5EC]/15 pointer-events-none select-none hidden md:block z-10"
          style={{
            left: leaf.x,
            top: leaf.y,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [leaf.rotate, leaf.rotate + 15, leaf.rotate - 15, leaf.rotate],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: leaf.delay,
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z" />
            <path d="M12 4C12 4 17 8 17 12C17 16 12 20 12 20C12 20 7 16 7 12C7 8 12 4 12 4Z" />
          </svg>
        </motion.div>
      ))}

      {/* Centered Hero Content */}
      <div className="max-w-4xl mx-auto flex flex-col items-center relative z-20">
        
        {/* Sub-badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-[1px] bg-gold-soft" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold-soft font-semibold font-sans">
            SANCTUARY OF WELLNESS
          </span>
          <span className="w-8 h-[1px] bg-gold-soft" />
        </motion.div>

        {/* Large Immersive Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif-cormorant text-5xl sm:text-6xl md:text-[5.4rem] font-light text-[#F9F5EC] leading-[1.12] mb-6 tracking-wide"
        >
          Rejuvenate <span className="font-serif-cormorant italic text-gold-soft font-normal">Naturally.</span>
          <br />
          Heal <span className="font-serif-cormorant italic text-gold-soft font-normal">Holistically.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-[#F9F5EC]/85 font-sans font-light leading-relaxed max-w-xl mb-12 tracking-wide"
        >
          Authentic Ayurvedic care designed to restore balance, vitality, and inner well-being. Experience centuries-old healing traditions tailored to your modern lifestyle.
        </motion.p>

        {/* Explore button with gold border & leaf slide-in */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button
            onClick={handleScrollToTreatments}
            className="relative overflow-hidden group px-10 py-5 bg-transparent border border-gold-soft text-gold-soft rounded-full font-sans text-xs font-semibold uppercase tracking-widest transition-all duration-500 hover:text-brown-dark hover:border-[#F9F5EC] flex items-center gap-2 cursor-pointer shadow-lg shadow-gold-rich/5"
          >
            <span className="absolute inset-0 bg-[#F9F5EC] w-0 transition-all duration-500 ease-out group-hover:w-full -z-10" />
            
            {/* Sliding leaf SVG */}
            <motion.span 
              className="w-0 overflow-hidden opacity-0 group-hover:w-4 group-hover:opacity-100 transition-all duration-500 ease-out flex items-center"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-brown-dark">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" />
                <path d="M12 4C12 4 17 8 17 12C17 16 12 20 12 20" />
              </svg>
            </motion.span>
            
            Explore Treatments
          </button>
        </motion.div>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 group"
        onClick={handleScrollToTreatments}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#F9F5EC]/65 group-hover:text-gold-soft transition-colors duration-300 font-medium">
          Scroll
        </span>
        <div className="w-6 h-10 rounded-full border border-[#F9F5EC]/40 group-hover:border-gold-soft transition-colors duration-300 flex justify-center p-1.5">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 rounded-full bg-gold-soft"
          />
        </div>
      </motion.div>
    </section>
  );
}
