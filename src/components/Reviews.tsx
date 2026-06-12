import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    name: "Anjali Sharma",
    rating: 5,
    text: "The treatments are truly effective and the staff is very caring. I felt real improvement in my health and energy.",
    avatarColor: "bg-[#D4A017]/10 text-gold-rich",
    initials: "AS"
  },
  {
    name: "Rohit Menon",
    rating: 5,
    text: "A peaceful place with authentic Ayurvedic therapies. My stress and sleep issues have improved tremendously.",
    avatarColor: "bg-[#556B2F]/10 text-olive-deep",
    initials: "RM"
  },
  {
    name: "Meera Nair",
    rating: 5,
    text: "Excellent experience! The doctors understand your body and provide personalized care. Highly recommended.",
    avatarColor: "bg-[#4B3425]/10 text-brown-dark",
    initials: "MN"
  },
  {
    name: "Dr. Sandeep K.",
    rating: 5,
    text: "Punarjany has revived my body and mind. The Panchakarma treatment was deep, relaxing, and life-changing.",
    avatarColor: "bg-[#D4A017]/10 text-gold-rich",
    initials: "SK"
  }
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section
      id="reviews"
      className="relative py-16 md:py-20 bg-[#F5EEDC] overflow-hidden"
    >
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-gold-rich/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="w-6 h-[1px] bg-gold-rich" />
              <span className="text-xs uppercase tracking-[0.25em] text-gold-rich font-medium font-sans">
                Patient Stories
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
              Google <span className="font-serif-cormorant italic text-gold-rich font-normal">Reviews</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-card rounded-3xl p-8 w-full max-w-sm flex flex-col items-center shadow-md border-gold-rich/20"
            >
              <div className="flex items-center gap-1.5 mb-4 select-none">
                <span className="text-2xl font-sans font-bold tracking-tight">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </span>
                <span className="text-xs uppercase font-sans tracking-widest text-brown-dark/40 font-medium">
                  Rating
                </span>
              </div>

              <div className="text-5xl font-serif-cormorant font-bold text-brown-dark mb-3">
                4.9
              </div>

              <div className="flex gap-1 mb-3 text-gold-rich">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-gold-rich stroke-gold-rich" />
                ))}
              </div>

              <div className="text-sm text-brown-dark/60 font-sans font-medium mb-6">
                128+ Patient Reviews
              </div>

              <div className="w-12 h-[1px] bg-gold-rich/30 mb-5" />

              <p className="text-xs text-brown-dark/75 italic text-center font-sans font-light">
                &ldquo;Trusted by hundreds of happy patients for authentic healing.&rdquo;
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-7 w-full flex flex-col relative">
            <div className="overflow-hidden relative min-h-[300px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="glass-card rounded-[2rem] p-6 md:p-8 w-full border border-gold-rich/20 relative shadow-lg shadow-gold-rich/2 bg-[#F9F5EC]/80"
                >
                  <div className="absolute bottom-6 right-8 text-[#FBBC05]/15 font-sans font-bold text-4xl select-none pointer-events-none">
                    G
                  </div>

                  <div className="flex gap-1 mb-5 text-gold-rich">
                    {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-rich stroke-gold-rich" />
                    ))}
                  </div>

                  <p className="text-base md:text-lg text-brown-dark/80 font-serif-cormorant italic leading-relaxed mb-8">
                    &ldquo;{reviews[currentIndex].text}&rdquo;
                  </p>

                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${reviews[currentIndex].avatarColor} flex items-center justify-center font-sans font-bold text-sm tracking-wider border border-gold-rich/10`}>
                      {reviews[currentIndex].initials}
                    </div>

                    <div className="flex flex-col">
                      <span className="font-serif-cormorant text-lg font-semibold text-brown-dark">
                        {reviews[currentIndex].name}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-gold-rich font-sans font-semibold">
                        Verified Patient
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex justify-center lg:justify-start gap-4 mt-8">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full border border-gold-rich/20 flex items-center justify-center hover:border-gold-rich hover:bg-gold-rich/5 text-brown-dark transition-all duration-300 focus:outline-none cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5 text-brown-dark" />
              </button>
              
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full border border-gold-rich/20 flex items-center justify-center hover:border-gold-rich hover:bg-gold-rich/5 text-brown-dark transition-all duration-300 focus:outline-none cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5 text-brown-dark" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
