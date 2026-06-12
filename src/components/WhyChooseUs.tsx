import { motion } from "framer-motion";

const features = [
  {
    num: "01",
    title: "Authentic Ayurveda",
    description: "Rooted in traditional healing wisdom and time-tested natural healing principles from ancient Vedic texts.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-gold-rich">
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        <path d="M12 6c3 0 5.5 2 5.5 5S15 16 12 16s-5.5-2-5.5-5 2.5-5 5.5-5z" />
        <circle cx="12" cy="11" r="1.5" className="fill-gold-rich" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Personalized Care",
    description: "Treatments tailored precisely to your unique Prakriti (body constitution) and holistic health targets.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-gold-rich">
        <path d="M18 21a6 6 0 0 0-12 0" />
        <circle cx="12" cy="10" r="4" />
        <path d="M12 2v2M12 16v2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Natural Therapies",
    description: "A chemical-free healing environment relying solely on pure organic herbs and medicated botanical oils.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-gold-rich">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5.67 1.5 1.5 1.5 1.5-.67 1.5-1.5zM12 12c-1.1 0-2-.9-2-2V8c0-1.1.9-2 2-2s2 .9 2 2v2c0 1.1-.9 2-2 2z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Experienced Experts",
    description: "Guided by certified Ayurvedic Vaidyas (doctors) and therapist specialists with decades of training.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-gold-rich">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative py-16 md:py-20 bg-[#F9F5EC] overflow-hidden border-t border-gold-rich/10"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-[30%] left-[5%] w-96 h-96 bg-gold-rich/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Asymmetrical Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Sticky Philosophy Banner */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="w-6 h-[1px] bg-gold-rich" />
              <span className="text-xs uppercase tracking-[0.25em] text-gold-rich font-medium font-sans">
                Our Philosophy
              </span>
              <span className="w-6 h-[1px] bg-gold-rich" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif-cormorant text-4xl md:text-5xl font-light text-brown-dark leading-tight mb-6"
            >
              Why Choose <span className="font-serif-cormorant italic text-gold-rich font-normal">Punarjany</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-12 h-[1px] bg-gold-rich/50 mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-sm md:text-base text-brown-dark/70 font-sans font-light leading-relaxed max-w-md"
            >
              We believe in restoring the natural harmony of body, mind, and spirit. Through carefully preserved traditional therapies and personalized care, we guide you back to your state of absolute vitality.
            </motion.p>
          </div>

          {/* Right Column: Staggered Interactive Rows */}
          <div className="lg:col-span-7 flex flex-col w-full">
            {features.map((feat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="group relative flex flex-col sm:flex-row gap-6 p-8 border-b border-gold-rich/10 transition-all duration-500 hover:bg-white/40 hover:translate-x-2 rounded-r-3xl"
              >
                {/* Active Hover left border bar */}
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gold-rich opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Numeric label */}
                <div className="font-serif-cormorant text-3xl font-light text-gold-rich/50 tracking-wider w-10 shrink-0">
                  {feat.num}
                </div>

                {/* SVG Icon inside premium ring */}
                <div className="w-12 h-12 rounded-full border border-gold-rich/20 flex items-center justify-center bg-white/20 shrink-0 group-hover:border-gold-rich group-hover:bg-gold-rich/5 transition-all duration-500">
                  <div className="transform group-hover:scale-110 transition-transform duration-500">
                    {feat.icon}
                  </div>
                </div>

                {/* Card Context */}
                <div className="flex flex-col flex-1">
                  <h3 className="font-serif-cormorant text-xl font-semibold text-brown-dark mb-2 tracking-wide group-hover:text-gold-rich transition-colors duration-300">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-brown-dark/65 font-sans leading-relaxed font-light">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
