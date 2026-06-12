import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5 text-gold-rich" />,
      label: "Phone",
      value: "+91 98765 43210",
      href: "tel:+919876543210"
    },
    {
      icon: <Mail className="w-5 h-5 text-gold-rich" />,
      label: "Email",
      value: "info@punarjany.com",
      href: "mailto:info@punarjany.com"
    },
    {
      icon: <MapPin className="w-5 h-5 text-gold-rich" />,
      label: "Address",
      value: "123, Wellness Street, Green Valley, Kerala 680001",
      href: "https://maps.google.com"
    },
    {
      icon: <Clock className="w-5 h-5 text-gold-rich" />,
      label: "Working Hours",
      value: "Mon - Sat: 9:00 AM - 7:00 PM | Sunday: Closed",
      href: null
    }
  ];

  return (
    <section
      id="contact"
      className="relative py-16 md:py-20 bg-gradient-to-b from-[#F9F5EC] to-[#F3E8D0] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-[50vw] h-[50vw] rounded-full bg-gold-rich/3 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-6 h-[1px] bg-gold-rich" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold-rich font-medium font-sans">
              Connect With Us
            </span>
            <span className="w-6 h-[1px] bg-gold-rich" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif-cormorant text-4xl md:text-5xl font-light text-brown-dark leading-tight"
          >
            Begin Your <span className="font-serif-cormorant italic text-gold-rich font-normal">Healing Journey</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-12 h-[1px] bg-gold-rich/50 mx-auto mt-4"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-serif-cormorant text-3xl font-semibold text-brown-dark mb-4">
                Punarjany Ayurvedic Centre
              </h3>
              <p className="text-sm text-brown-dark/70 font-sans font-light leading-relaxed mb-6 max-w-md">
                Our sanctuary is nestled in the lush green valleys of Kerala, providing a serene environment ideal for deep healing, detoxification, and peaceful reflection.
              </p>

              <div className="flex flex-col gap-4 mb-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full border border-gold-rich/20 flex items-center justify-center bg-white/40 shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-brown-dark/40 font-semibold font-sans mb-0.5">
                        {info.label}
                      </h4>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.label === "Address" ? "_blank" : undefined}
                          rel={info.label === "Address" ? "noopener noreferrer" : undefined}
                          className="text-sm font-sans font-medium text-brown-dark hover:text-gold-rich transition-colors duration-300"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm font-sans font-medium text-brown-dark">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-widest text-brown-dark/40 font-semibold font-sans mb-2.5">
                Follow Our Wisdom
              </h4>
              <div className="flex gap-4">
                {[
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    ),
                    href: "#"
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    ),
                    href: "#"
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                      </svg>
                    ),
                    href: "#"
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    ),
                    href: "#"
                  }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-full border border-gold-rich/20 flex items-center justify-center bg-white/40 text-brown-dark hover:border-gold-rich hover:bg-gold-rich hover:text-white transition-all duration-300 cursor-pointer"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 w-full h-[400px] lg:h-auto min-h-[350px] relative rounded-[2rem] overflow-hidden border border-gold-rich/20 shadow-lg shadow-gold-rich/5 bg-white/40 p-2"
          >
            <div className="absolute inset-4 rounded-[1.8rem] border border-gold-rich/10 z-10 pointer-events-none" />

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125745.72750989396!2d76.24076326129994!3d9.978696879893998!2m3!1f0!2f0!3f0!2m3!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d08f976fbcd%3A0x88dbb4b6cf3a60a7!2sKochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(20%) sepia(30%) hue-rotate(5deg) contrast(90%) brightness(95%)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-[1.6rem] w-full h-full relative z-0"
              title="Punarjany Ayurvedic Centre Location Map"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
