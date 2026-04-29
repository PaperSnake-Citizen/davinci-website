import { useEffect, useState } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <section
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0E0E0E]"
      >
        {/* Background texture layer */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        {/* Gold radial glow center */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)",
          }}
        />

        {/* Top decorative line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-linear-to-b from-transparent to-[#C9A84C]/40" />

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-linear-to-t from-transparent to-[#C9A84C]/40" />

        {/* Corner accents */}
        {["top-8 left-8", "top-8 right-8", "bottom-8 left-8", "bottom-8 right-8"].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-8 h-8 opacity-30`}>
            <div className={`absolute w-full h-px bg-[#C9A84C] ${i < 2 ? "top-0" : "bottom-0"}`} />
            <div className={`absolute h-full w-px bg-[#C9A84C] ${i % 2 === 0 ? "left-0" : "right-0"}`} />
          </div>
        ))}

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">

          {/* Rating badge */}
          <div
            className={`flex items-center gap-2 mb-8 px-4 py-2 border border-[#C9A84C]/30 bg-[#C9A84C]/5 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "100ms", fontFamily: "'DM Sans', sans-serif" }}
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3 h-3 fill-[#C9A84C]" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-[#C9A84C] text-xs font-medium tracking-widest uppercase">
              5.0 · 14 Google Reviews
            </span>
          </div>

          {/* Eyebrow */}
          <p
            className={`text-[#F5ECD7]/40 text-[11px] tracking-[0.3em] uppercase mb-6 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "200ms", fontFamily: "'DM Sans', sans-serif" }}
          >
            Jamshoro, Pakistan
          </p>

          {/* Main headline */}
          <h1
            className={`text-[#F5ECD7] leading-[1.05] mb-6 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(52px, 9vw, 110px)",
              fontWeight: 700,
              transitionDelay: "300ms",
            }}
          >
            Where Art
            <br />
            <em className="text-[#C9A84C] not-italic">Comes Alive</em>
          </h1>

          {/* Gold divider */}
          <div
            className={`flex items-center gap-4 mb-8 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "400ms" }}
          >
            <div className="w-16 h-px bg-[#C9A84C]/40" />
            <div className="w-1 h-1 rounded-full bg-[#C9A84C]/60" />
            <div className="w-16 h-px bg-[#C9A84C]/40" />
          </div>

          {/* Subheadline */}
          <p
            className={`text-[#F5ECD7]/60 max-w-xl leading-relaxed mb-12 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(15px, 2vw, 18px)",
              fontWeight: 300,
              transitionDelay: "500ms",
            }}
          >
            A creative sanctuary where talent is nurtured, art is celebrated,
            and every student finds their voice.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center gap-4 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "600ms" }}
          >
            <a
              href="#gallery"
              className="group flex items-center gap-3 bg-[#C9A84C] text-[#111111] px-8 py-4 text-[12px] font-medium tracking-[0.16em] uppercase transition-all duration-300 hover:bg-[#E8C86A] hover:-translate-y-0.5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Explore the Studio
              <svg className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 12 12" fill="none">
                <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            <a
              href={`https://wa.me/923002150059`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-[#C9A84C]/40 text-[#F5ECD7]/70 px-8 py-4 text-[12px] font-medium tracking-[0.16em] uppercase transition-all duration-300 hover:border-[#C9A84C] hover:text-[#C9A84C] hover:-translate-y-0.5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              WhatsApp Us
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>

          {/* Scroll indicator */}
          <div
            className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: "900ms" }}
          >
            <span
              className="text-[#F5ECD7]/30 text-[10px] tracking-[0.25em] uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Scroll
            </span>
            <div className="w-px h-8 bg-linear-to-b from-[#C9A84C]/40 to-transparent animate-pulse" />
          </div>

        </div>
      </section>
    </>
  );
}