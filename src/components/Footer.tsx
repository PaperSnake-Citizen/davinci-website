export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      label: "WhatsApp",
      href: "https://wa.me/923002150059",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
    },
    {
      label: "Google Maps",
      href: "https://maps.google.com/?q=Da+Vinci+Art+Studio+Jamshoro",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <footer className="relative w-full bg-[#080808] overflow-hidden">

        {/* Top gold line */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-[#C9A84C]/40 to-transparent" />

        {/* Main footer content */}
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-12">

          {/* Background large text watermark */}
          <div
            className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[#C9A84C]/2 select-none pointer-events-none"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(60px, 12vw, 160px)",
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            DA VINCI
          </div>

          {/* Top section */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">

            {/* Brand column */}
            <div className="flex flex-col gap-6 md:col-span-1">
              <div>
                <div
                  className="text-[#C9A84C] mb-1"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "32px",
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  Da Vinci
                </div>
                <div
                  className="text-[#F5ECD7]/30 text-[10px] tracking-[0.25em] uppercase"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Art Studio & Gallery
                </div>
              </div>

              <p
                className="text-[#F5ECD7]/40 leading-relaxed max-w-xs"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "17px",
                  fontStyle: "italic",
                }}
              >
                "Crafting Artists, One Stroke at a Time."
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex gap-0.75">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3 h-3 fill-[#C9A84C]" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span
                  className="text-[#F5ECD7]/30 text-[11px] tracking-wider"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  5.0 · 14 Google Reviews
                </span>
              </div>

              {/* Social icons */}
              <div className="flex items-center gap-3 mt-2">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 border border-[#C9A84C]/15 text-[#F5ECD7]/35 flex items-center justify-center transition-all duration-300 hover:border-[#C9A84C]/50 hover:text-[#C9A84C] hover:-translate-y-0.5"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Nav links column */}
            <div className="flex flex-col gap-4">
              <span
                className="text-[#C9A84C] text-[10px] tracking-[0.3em] uppercase mb-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Navigation
              </span>
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="group flex items-center gap-2 text-[#F5ECD7]/45 hover:text-[#C9A84C] transition-colors duration-300 w-fit"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "14px",
                    fontWeight: 300,
                  }}
                >
                  <div className="w-3 h-px bg-[#C9A84C]/30 group-hover:w-5 group-hover:bg-[#C9A84C] transition-all duration-300" />
                  {link.label}
                </a>
              ))}
            </div>

            {/* Contact info column */}
            <div className="flex flex-col gap-4">
              <span
                className="text-[#C9A84C] text-[10px] tracking-[0.3em] uppercase mb-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Find Us
              </span>

              <div className="flex flex-col gap-5">
                {[
                  { label: "Address", value: "A-172, Sindh University Employees CHS, Jamshoro, 76060" },
                  { label: "Phone", value: "+92 300 2150059" },
                  { label: "Hours", value: "Opens 12:00 PM · Mon–Sat" },
                  { label: "Web", value: "davincistudiogallery.com" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <span
                      className="text-[#F5ECD7]/25 text-[9px] tracking-[0.25em] uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="text-[#F5ECD7]/50"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "13px",
                        fontWeight: 300,
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px bg-[#C9A84C]/10" />
            <div className="w-1 h-1 rounded-full bg-[#C9A84C]/30" />
            <div className="flex-1 h-px bg-[#C9A84C]/10" />
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <span
              className="text-[#F5ECD7]/20 text-[11px] tracking-wider"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              © {currentYear} Da Vinci Art Studio & Gallery · Jamshoro, Pakistan · All rights reserved.
            </span>

            <div className="flex items-center gap-6">
              <a
                href="https://www.davincistudiogallery.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5ECD7]/20 hover:text-[#C9A84C]/60 text-[11px] tracking-wider transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                davincistudiogallery.com
              </a>
              <a
                href="https://wa.me/923002150059"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5ECD7]/20 hover:text-[#C9A84C]/60 text-[11px] tracking-wider transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                +92 300 2150059
              </a>
            </div>
          </div>
        </div>

        {/* Very bottom gold line */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

      </footer>
    </>
  );
}