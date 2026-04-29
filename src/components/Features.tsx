import { useEffect, useRef, useState } from "react";

export default function Features() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="M2 2l7.586 7.586" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      ),
      label: "01",
      title: "Relaxed Atmosphere",
      description:
        "A welcoming, pressure-free environment designed to unlock your creativity and keep you inspired every single session.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 00-3-3.87" />
          <path d="M16 3.13a4 4 0 010 7.75" />
        </svg>
      ),
      label: "02",
      title: "Expert Instructors",
      description:
        "Our passionate teachers provide clear, step-by-step guidance tailored to every student's unique pace and skill level.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
      label: "03",
      title: "5 Star Excellence",
      description:
        "Rated 5.0 by our proud community of artists and students. A reputation built entirely on results and genuine care.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
          <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
        </svg>
      ),
      label: "04",
      title: "All Skill Levels",
      description:
        "From complete beginners picking up a brush for the first time to advanced artists refining their technique — everyone belongs here.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      ),
      label: "05",
      title: "Studio & Gallery",
      description:
        "Not just a studio — a full gallery space where student and professional artwork is showcased and celebrated year-round.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        </svg>
      ),
      label: "06",
      title: "Passion-Driven",
      description:
        "Every class is taught with genuine love for art and teaching. That energy is contagious — you will feel it the moment you walk in.",
    },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <section
        id="features"
        ref={ref}
        className="relative w-full bg-[#111111] py-32 overflow-hidden"
      >
        {/* Background glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

          {/* Section header */}
          <div className="flex flex-col items-center text-center mb-20">
            <div
              className={`flex items-center gap-4 mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <div className="w-8 h-[1px] bg-[#C9A84C]/60" />
              <span
                className="text-[#C9A84C] text-[11px] tracking-[0.3em] uppercase"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Our Strengths
              </span>
              <div className="w-8 h-[1px] bg-[#C9A84C]/60" />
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
              Why Artists{" "}
              <em className="text-[#C9A84C] not-italic">Love</em> Da Vinci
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
              Everything we do is designed to help you grow as an artist and
              feel at home in our creative space.
            </p>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-[#C9A84C]/10">
            {features.map((feature, i) => (
              <div
                key={i}
                className={`group relative bg-[#111111] p-10 flex flex-col gap-6 transition-all duration-700 hover:bg-[#161616] cursor-default ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                {/* Hover gold top border */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-[#C9A84C] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Number + Icon row */}
                <div className="flex items-start justify-between">
                  <div className="text-[#C9A84C] transition-transform duration-300 group-hover:-translate-y-1">
                    {feature.icon}
                  </div>
                  <span
                    className="text-[#F5ECD7]/10 group-hover:text-[#C9A84C]/20 transition-colors duration-300"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "48px",
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    {feature.label}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-[#F5ECD7] group-hover:text-[#C9A84C] transition-colors duration-300"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "22px",
                    fontWeight: 600,
                  }}
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p
                  className="text-[#F5ECD7]/45 leading-relaxed"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "14px",
                    fontWeight: 300,
                  }}
                >
                  {feature.description}
                </p>

                {/* Bottom gold line */}
                <div className="mt-auto pt-6 flex items-center gap-3">
                  <div className="w-6 h-[1px] bg-[#C9A84C]/30 group-hover:w-12 group-hover:bg-[#C9A84C]/60 transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom divider */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center px-12">
          <div className="flex-1 h-[1px] bg-[#C9A84C]/10" />
          <div className="mx-4 w-1 h-1 rounded-full bg-[#C9A84C]/30" />
          <div className="flex-1 h-[1px] bg-[#C9A84C]/10" />
        </div>
      </section>
    </>
  );
}