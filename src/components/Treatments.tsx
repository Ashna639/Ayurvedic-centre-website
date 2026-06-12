import { motion } from "framer-motion";

const treatments = [
  {
    name: "Panchakarma",
    description: "Deep purification & detoxification therapy to restore body balance.",
    icon: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-9 h-9 text-gold-rich">
        <path d="M15 65h70M25 65v15M75 65v15M30 45c0-10 10-15 20-15s20 5 20 15v20H30V45z" strokeLinecap="round" />
        <circle cx="50" cy="20" r="4" />
        <path d="M50 30v5M40 33v2M60 33v2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Abhyanga Therapy",
    description: "Warm herbal oil full-body massage to release muscle tension.",
    icon: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-9 h-9 text-gold-rich">
        <path d="M50 25c-8.3 0-15 6.7-15 15 0 12 15 25 15 25s15-13 15-25c0-8.3-6.7-15-15-15z" />
        <path d="M38 52a12 12 0 0 0 24 0" strokeLinecap="round" />
        <path d="M50 15v5M35 22l4 3M65 22l-4 3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Stress Management",
    description: "Mindfulness and relaxation therapies for mental peace and clarity.",
    icon: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-9 h-9 text-gold-rich">
        <circle cx="50" cy="25" r="8" />
        <path d="M50 33c-15 0-20 12-20 25h40C70 45 65 33 50 33z" strokeLinecap="round" />
        <path d="M30 58c-5 0-10-8-5-12M70 58c5 0 10-8 5-12" strokeLinecap="round" />
        <path d="M42 70c4 4 12 4 16 0" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Detox Programs",
    description: "Custom herbal diets and therapies to eliminate body toxins naturally.",
    icon: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-9 h-9 text-gold-rich">
        <path d="M25 40c0 20 11.2 30 25 30s25-10 25-30H25z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 70v15M35 85h30" strokeLinecap="round" />
        <path d="M42 22l15 28M38 48c5-10 12-15 20-15" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Wellness Consultation",
    description: "Pulse reading and lifestyle consultation with expert doctors.",
    icon: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-9 h-9 text-gold-rich">
        <rect x="30" y="25" width="40" height="55" rx="5" />
        <path d="M45 25V20a3 3 0 0 1 6 0v5" strokeLinecap="round" />
        <path d="M40 42h20M40 52h20M40 62h12" strokeLinecap="round" />
        <circle cx="60" cy="62" r="2" className="fill-gold-rich" />
      </svg>
    ),
  },
  {
    name: "Rejuvenation Therapies",
    description: "Ayurvedic Rasayana procedures to slow aging and boost immunity.",
    icon: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-9 h-9 text-gold-rich">
        <path d="M50 75c8-15 18-20 22-35-15 3-22 15-22 35zm0 0c-8-15-18-20-22-35 15 3 22 15 22 35z" strokeLinejoin="round" />
        <path d="M50 75c3-18 8-28 12-42-10 8-12 24-12 42zm0 0c-3-18-8-28-12-42 10 8 12 24 12 42z" strokeLinejoin="round" />
        <path d="M50 75c0-22 0-32 0-48" strokeLinecap="round" />
        <path d="M32 75c6-6 12-8 18-8s12 2 18 8" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Treatments() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="treatments"
      className="relative py-16 md:py-20 bg-[#F5EEDC] overflow-hidden"
    >
      {/* Background glow shape */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-gold-rich/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-6 h-[1px] bg-gold-rich" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold-rich font-medium font-sans">
              Healing Journeys
            </span>
            <span className="w-6 h-[1px] bg-gold-rich" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif-cormorant text-4xl md:text-5xl font-light text-brown-dark leading-tight"
          >
            Our Sacred <span className="font-serif-cormorant italic text-gold-rich font-normal">Treatments</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-12 h-[1px] bg-gold-rich/50 mx-auto mt-4"
          />
        </div>

        {/* Circular Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14 justify-items-center"
        >
          {treatments.map((treatment, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center text-center max-w-[280px] group cursor-pointer"
            >
              
              {/* Concentric Dual-Rotating Rings Frame */}
              <div className="relative w-44 h-44 flex items-center justify-center mb-6 shrink-0 select-none">
                
                {/* Outer Concentric Ring - Rotates Clockwise on Hover */}
                <div className="absolute inset-0 rounded-full border border-gold-rich/25 pointer-events-none transition-transform duration-[1200ms] ease-out group-hover:rotate-180" />
                
                {/* Inner Concentric Dashed Ring - Rotates Counter-Clockwise on Hover */}
                <div className="absolute inset-1.5 rounded-full border border-dashed border-gold-rich/15 pointer-events-none transition-transform duration-[1200ms] ease-out group-hover:-rotate-180" />

                {/* Main Circular Card (Frosted Glass) */}
                <motion.div
                  whileHover={{
                    scale: 0.96, // Concentrates card slightly as outer rings expand, creating a premium depth shift
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-36 h-36 rounded-full border border-gold-rich/15 flex items-center justify-center bg-white/35 backdrop-blur-xl shadow-sm shadow-gold-rich/2 relative transition-all duration-500 group-hover:border-gold-rich group-hover:bg-[#F9F5EC]/70 group-hover:shadow-[0_0_40px_rgba(212,160,23,0.25)]"
                >
                  {/* Subtle inner alignment ring */}
                  <div className="absolute inset-2 rounded-full border border-gold-rich/5 group-hover:border-gold-rich/20 transition-colors duration-500" />
                  
                  {/* Icon */}
                  <div className="relative z-10 transition-transform duration-500 group-hover:scale-108 group-hover:rotate-6">
                    {treatment.icon}
                  </div>
                </motion.div>
              </div>

              {/* Title & Description */}
              <h3 className="font-serif-cormorant text-2xl font-medium text-brown-dark mb-2 group-hover:text-gold-rich transition-colors duration-300">
                {treatment.name}
              </h3>
              
              <div className="w-6 h-[1px] bg-gold-rich/20 mb-3 group-hover:w-10 group-hover:bg-gold-rich transition-all duration-300" />
              
              <p className="text-xs text-brown-dark/70 font-sans font-light leading-relaxed">
                {treatment.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
