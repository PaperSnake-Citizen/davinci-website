import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <nav className="sticky top-0 z-50 w-full bg-[#111111] border-b border-[#C9A84C]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-[72px] flex items-center justify-between">

          {/* Logo */}
          <div className="flex flex-col gap-[2px]">
            <span
              className="text-[#C9A84C] text-xl font-bold tracking-wide leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Da Vinci
            </span>
            <span
              className="text-[#F5ECD7]/50 text-[10px] font-light tracking-[0.18em] uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Art Studio & Gallery
            </span>
          </div>

          {/* Desktop Nav Links */}
          <ul
            className="hidden md:flex items-center gap-9"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative text-[13px] text-[#F5ECD7]/70 uppercase tracking-widest transition-colors duration-300 hover:text-[#C9A84C] group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C9A84C] transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-5">
            <div className="w-[1px] h-5 bg-[#C9A84C]/25" />
            <a
              href="#contact"
              className="text-[#111111] bg-[#C9A84C] text-[12px] font-medium tracking-[0.14em] uppercase px-6 py-[10px] transition-all duration-300 hover:bg-[#E8C86A] hover:-translate-y-[1px]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Visit Us
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block w-6 h-[1.5px] bg-[#C9A84C] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
            <span className={`block w-6 h-[1.5px] bg-[#C9A84C] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-[1.5px] bg-[#C9A84C] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
          </button>

        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-[#111111] border-t border-[#C9A84C]/10 overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-64 py-4" : "max-h-0"}`}
        >
          <ul className="flex flex-col items-center gap-6 py-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[13px] text-[#F5ECD7]/70 uppercase tracking-widest hover:text-[#C9A84C] transition-colors duration-300"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="text-[#111111] bg-[#C9A84C] text-[12px] font-medium tracking-[0.14em] uppercase px-6 py-[10px]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Visit Us
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}