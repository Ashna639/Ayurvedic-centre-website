export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-[#4B3425] text-[#F9F5EC] border-t border-gold-rich/10 py-10 md:py-12 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-rich/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        <div className="flex flex-col items-center text-center mb-6">
          <a
            href="#home"
            onClick={handleScrollToTop}
            className="flex items-center gap-2.5 mb-4 group"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-9 h-9 text-gold-soft group-hover:text-gold-rich transition-colors duration-300"
            >
              <path
                d="M12 21C12 21 17 17 17 12C17 9.5 15.5 8 13.5 8C12.5 8 12 8.5 12 8.5C12 8.5 11.5 8 10.5 8C8.5 8 7 9.5 7 12C7 17 12 21 12 21Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 21C12 21 21 17 21 11C21 8.5 19 7 17 7C15.5 7 14.5 8 14.5 8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 21C12 21 3 17 3 11C3 8.5 5 7 7 7C8.5 7 9.5 8 9.5 8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="13" r="1.5" className="fill-gold-soft" />
            </svg>
            <div className="flex flex-col text-left">
              <span className="font-serif-cormorant text-2xl font-bold tracking-widest text-[#F9F5EC] group-hover:text-gold-soft transition-colors duration-300">
                PUNARJANY
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-gold-soft font-sans font-semibold">
                Ayurvedic Centre
              </span>
            </div>
          </a>

          <p className="text-sm text-[#F9F5EC]/70 font-sans font-light max-w-sm tracking-wide leading-relaxed">
            &ldquo;Empowering lives through the timeless wisdom of Ayurveda.&rdquo;
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-6 text-xs uppercase tracking-[0.15em] font-sans font-medium text-[#F9F5EC]/60">
          {[
            { name: "Home", href: "#home" },
            { name: "About", href: "#about" },
            { name: "Treatments", href: "#treatments" },
            { name: "Gallery", href: "#gallery" },
            { name: "Reviews", href: "#reviews" },
            { name: "Contact", href: "#contact" },
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-gold-soft transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="w-full max-w-4xl h-[1px] bg-gold-rich/10 mb-6" />

        <div className="w-full max-w-4xl flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-[#F9F5EC]/50 font-sans">
          
          <div>
            &copy; {new Date().getFullYear()} Punarjany Ayurvedic Centre. All rights reserved.
          </div>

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
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="w-8 h-8 rounded-full border border-gold-rich/10 flex items-center justify-center text-[#F9F5EC]/50 hover:border-gold-soft hover:text-gold-soft hover:bg-[#F9F5EC]/5 transition-all duration-300 cursor-pointer"
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>

      </div>
    </footer>
  );
}
