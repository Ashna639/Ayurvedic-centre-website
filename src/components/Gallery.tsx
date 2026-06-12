import { motion } from "framer-motion";

const galleryImages = [
  {
    src: "/images/gallery-massage.png",
    alt: "Ayurvedic warm oil body massage (Abhyanga)",
    title: "Abhyanga Therapy",
    subtitle: "Harmonizing Flow",
    gridSpan: "lg:col-span-5 md:col-span-6 col-span-12",
    height: "h-[320px] md:h-[450px]"
  },
  {
    src: "/images/gallery-interior.png",
    alt: "Luxurious reception lobby of wellness resort",
    title: "The Sanctuary Lobby",
    subtitle: "Serene Arrival",
    gridSpan: "lg:col-span-7 md:col-span-6 col-span-12",
    height: "h-[320px] md:h-[450px]"
  },
  {
    src: "/images/gallery-herbs.png",
    alt: "Healing Ayurvedic herbs and spices in brass bowls",
    title: "Sacred Herbs & Spices",
    subtitle: "Pure Organic Essence",
    gridSpan: "lg:col-span-4 md:col-span-6 col-span-12",
    height: "h-[320px] md:h-[380px]"
  },
  {
    src: "/images/gallery-oils.png",
    alt: "Amber bottles containing Ayurvedic botanical oils",
    title: "Botanical Elixirs",
    subtitle: "Nourishing Extracts",
    gridSpan: "lg:col-span-4 md:col-span-6 col-span-12",
    height: "h-[320px] md:h-[380px]"
  },
  {
    src: "/images/gallery-room.png",
    alt: "Serene massage room with candle lights",
    title: "Treatment Sanctum",
    subtitle: "Inner Peace",
    gridSpan: "lg:col-span-4 md:col-span-12 col-span-12",
    height: "h-[320px] md:h-[380px]"
  }
];

export default function Gallery() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="gallery"
      className="relative py-16 md:py-20 bg-[#F9F5EC] overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] rounded-full bg-gold-rich/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-6 h-[1px] bg-gold-rich" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold-rich font-medium font-sans">
              Visual Journey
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
            Healing <span className="font-serif-cormorant italic text-gold-rich font-normal">Experiences</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-12 h-[1px] bg-gold-rich/50 mx-auto mt-4"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-12 gap-6 lg:gap-8"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              variants={imageVariants}
              className={`${image.gridSpan} group relative rounded-[2rem] overflow-hidden border border-gold-rich/10 bg-[#F3E8D0]/30 shadow-md shadow-brown-dark/2`}
            >
              <div className={`relative w-full ${image.height} overflow-hidden`}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1500ms] ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/90 via-brown-dark/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-700" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-3 group-hover:translate-y-0 transition-transform duration-700 ease-out z-10">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold-soft font-semibold font-sans mb-1.5 block">
                    {image.subtitle}
                  </span>
                  <h3 className="font-serif-cormorant text-2xl md:text-3xl text-white font-medium mb-1">
                    {image.title}
                  </h3>
                  
                  <div className="w-0 h-[1px] bg-gold-rich group-hover:w-16 transition-all duration-700 delay-100" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
