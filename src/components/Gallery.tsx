import { useEffect, useRef, useState } from "react";
import oilCollection from "../assets/collection.jpg";
import studentWork from "../assets/studentWork.jpg";
import portrait from "../assets/portrait.jpg";
import abstract from "../assets/abstract.jpg";
import sketch from "../assets/sketch.jpg";

export default function Gallery() {
  const [visible, setVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const galleryItems = [
    { size: "large", label: "Oil on Canvas", title: "Studio Collection", img: oilCollection },
    { size: "small", label: "Watercolor", title: "Student Work", img: studentWork },
    { size: "small", label: "Charcoal", title: "Portrait Series", img: portrait },
    { size: "small", label: "Acrylic", title: "Abstract Series", img: abstract },
    { size: "small", label: "Pencil Sketch", title: "Life Drawing", img: sketch },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <section
        id="gallery"
        ref={ref}
        className="relative w-full bg-[#0E0E0E] py-32 overflow-hidden"
      >
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        {/* Right glow */}
        <div
          className="absolute -right-32 top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

          {/* Section header */}
          <div className="flex flex-col items-center text-center mb-16">
            <div
              className={`flex items-center gap-4 mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <div className="w-8 h-px bg-[#C9A84C]/60" />
              <span
                className="text-[#C9A84C] text-[11px] tracking-[0.3em] uppercase"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Our Work
              </span>
              <div className="w-8 h-px bg-[#C9A84C]/60" />
            </div>

            <h2
              className={`text-[#F5ECD7] leading-tight mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(36px, 5vw, 60px)",
                fontWeight: 700,
                transitionDelay: "150ms",
              }}
            >
              The Studio{" "}
              <em className="text-[#C9A84C] not-italic">Gallery</em>
            </h2>

            <p
              className={`text-[#F5ECD7]/45 max-w-lg leading-relaxed transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(14px, 1.5vw, 16px)",
                fontWeight: 300,
                transitionDelay: "250ms",
              }}
            >
              A glimpse into the beautiful work created within our studio walls —
              by our students, instructors, and visiting artists.
            </p>
          </div>

          {/* Masonry-style grid */}
          <div
            className={`grid grid-cols-2 md:grid-cols-3 gap-3 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "350ms" }}
          >
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`relative group overflow-hidden bg-[#1A1A1A] border border-[#C9A84C]/10 cursor-pointer transition-all duration-500 hover:border-[#C9A84C]/40 ${item.size === "large" ? "row-span-2" : "row-span-1"}`}
                style={{
                  aspectRatio: item.size === "large" ? "4/5" : "4/3",
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Placeholder content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <img src={item.img} alt={item.label} className="w-full h-full object-cover" />
                </div>

                {/* Hover overlay */}
                <div
                  className={`absolute inset-0 bg-[#0E0E0E]/80 flex flex-col justify-end p-6 transition-all duration-400 ${hoveredIndex === i ? "opacity-100" : "opacity-0"}`}
                >
                  {/* Gold corner top left */}
                  <div className="absolute top-4 left-4 w-6 h-6">
                    <div className="absolute top-0 left-0 w-full h-px bg-[#C9A84C]" />
                    <div className="absolute top-0 left-0 h-full w-px bg-[#C9A84C]" />
                  </div>
                  {/* Gold corner bottom right */}
                  <div className="absolute bottom-4 right-4 w-6 h-6">
                    <div className="absolute bottom-0 right-0 w-full h-px bg-[#C9A84C]" />
                    <div className="absolute bottom-0 right-0 h-full w-px bg-[#C9A84C]" />
                  </div>

                  <span
                    className="text-[#C9A84C] text-[10px] tracking-[0.25em] uppercase mb-1"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="text-[#F5ECD7] text-lg font-semibold"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.title}
                  </span>
                </div>

                {/* Gold border sweep on hover */}
                <div className="absolute inset-0 border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/30 transition-all duration-500" />
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div
            className={`flex flex-col items-center mt-16 gap-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "600ms" }}
          >
            <p
              className="text-[#F5ECD7]/35 text-[12px] tracking-[0.2em] uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Want to see more?
            </p>
            <a
              href={`https://wa.me/923002150059?text=Hi! I'd love to see more of your artwork and gallery.`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 border border-[#C9A84C]/30 text-[#F5ECD7]/70 px-8 py-4 text-[12px] font-medium tracking-[0.16em] uppercase transition-all duration-300 hover:border-[#C9A84C] hover:text-[#C9A84C] hover:-translate-y-0.5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Request Full Gallery
              <svg className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 12 12" fill="none">
                <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

        </div>

        {/* Bottom divider */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center px-12">
          <div className="flex-1 h-px bg-[#C9A84C]/10" />
          <div className="mx-4 w-1 h-1 rounded-full bg-[#C9A84C]/30" />
          <div className="flex-1 h-px bg-[#C9A84C]/10" />
        </div>
      </section>
    </>
  );
}