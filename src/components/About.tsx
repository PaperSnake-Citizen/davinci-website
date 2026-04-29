import { useEffect, useRef, useState } from "react";
import studioImg from "../assets/studio.jpg";

export default function About() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: "5.0", label: "Google Rating" },
    { value: "14+", label: "Happy Reviews" },
    { value: "100+", label: "Students Taught" },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <section
        id="about"
        ref={ref}
        className="relative w-full bg-[#0E0E0E] py-32 overflow-hidden"
      >
        {/* Background subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(201,168,76,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Gold glow left */}
        <div
          className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

          {/* Top gold line */}
          <div
            className={`flex items-center gap-4 mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <div className="w-12 h-px bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-[11px] tracking-[0.3em] uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Who We Are
            </span>
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Left — Text */}
            <div className="flex flex-col">

              <h2
                className={`text-[#F5ECD7] leading-[1.08] mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(38px, 5vw, 64px)",
                  fontWeight: 700,
                  transitionDelay: "150ms",
                }}
              >
                A Place to{" "}
                <em className="text-[#C9A84C] not-italic">Create,</em>
                <br />
                Learn & Inspire
              </h2>

              <p
                className={`text-[#F5ECD7]/55 leading-relaxed mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(15px, 1.6vw, 17px)",
                  fontWeight: 300,
                  transitionDelay: "250ms",
                }}
              >
                Nestled in the heart of Jamshoro, Da Vinci Art Studio & Gallery
                is more than just a space — it is a creative home. Our warm and
                relaxed atmosphere combined with passionate, world-class
                instructors makes it the perfect place for artists of all levels
                to grow and express themselves.
              </p>

              <p
                className={`text-[#F5ECD7]/55 leading-relaxed mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(15px, 1.6vw, 17px)",
                  fontWeight: 300,
                  transitionDelay: "350ms",
                }}
              >
                Whether you are a complete beginner or a seasoned artist looking
                to refine your craft, our studio welcomes you with open arms and
                expert guidance every step of the way.
              </p>

              {/* Stats row */}
              <div
                className={`grid grid-cols-3 gap-4 mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: "450ms" }}
              >
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center text-center p-4 border border-[#C9A84C]/15 bg-[#C9A84C]/3"
                  >
                    <span
                      className="text-[#C9A84C] leading-none mb-1"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "clamp(28px, 4vw, 40px)",
                        fontWeight: 700,
                      }}
                    >
                      {stat.value}
                    </span>
                    <span
                      className="text-[#F5ECD7]/40 text-[10px] tracking-[0.2em] uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div
                className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: "550ms" }}
              >
                <a
                  href="#gallery"
                  className="group inline-flex items-center gap-3 text-[#C9A84C] border-b border-[#C9A84C]/40 pb-1 text-[12px] tracking-[0.2em] uppercase transition-all duration-300 hover:border-[#C9A84C] hover:gap-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  View Our Gallery
                  <svg className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 12 12" fill="none">
                    <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right — Image block */}
            <div
              className={`relative transition-all duration-1000 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
              style={{ transitionDelay: "300ms" }}
            >
              {/* Main image box */}
              <div className="relative aspect-4/5 w-full bg-[#1A1A1A] border border-[#C9A84C]/20 overflow-hidden">

                <img src={studioImg} alt="Studio" className="w-full h-full object-cover" />

                {/* Gold corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8">
                  <div className="absolute top-0 left-0 w-full h-px bg-[#C9A84C]/60" />
                  <div className="absolute top-0 left-0 h-full w-px bg-[#C9A84C]/60" />
                </div>
                <div className="absolute bottom-4 right-4 w-8 h-8">
                  <div className="absolute bottom-0 right-0 w-full h-px bg-[#C9A84C]/60" />
                  <div className="absolute bottom-0 right-0 h-full w-px bg-[#C9A84C]/60" />
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-6 -left-6 bg-[#C9A84C] px-6 py-4 flex flex-col"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                <span className="text-[#111111] text-3xl font-bold leading-none">5★</span>
                <span
                  className="text-[#111111]/70 text-[10px] tracking-[0.15em] uppercase mt-1"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Rated in Jamshoro
                </span>
              </div>

              {/* Decorative offset border */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border border-[#C9A84C]/15 -z-10" />
            </div>

          </div>
        </div>

        {/* Bottom section divider */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center px-12">
          <div className="flex-1 h-px bg-[#C9A84C]/10" />
          <div className="mx-4 w-1 h-1 rounded-full bg-[#C9A84C]/30" />
          <div className="flex-1 h-px bg-[#C9A84C]/10" />
        </div>
      </section>
    </>
  );
}