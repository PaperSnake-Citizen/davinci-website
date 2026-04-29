import { useEffect, useRef, useState } from "react";

export default function Reviews() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const reviewCount = 4;

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % reviewCount);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const reviews = [
    {
      name: "Sindhiya Hashmi",
      initials: "SH",
      date: "A year ago",
      review:
        "Da Vinci Art Studio is the best place. The atmosphere is relaxed and it is a great place to work and learn. The teachers are incredibly cooperative and supportive, always willing to help and guide you through every step.",
    },
    {
      name: "Merry Mughal",
      initials: "MM",
      date: "9 months ago",
      review:
        "Da Vinci Art Studio is the best! The relaxed atmosphere makes it perfect for learning and creating. The teachers are super supportive and cooperative, which makes it an ideal place to develop your artistic skills.",
    },
    {
      name: "Noor Langah",
      initials: "NL",
      date: "A year ago",
      review:
        "I highly recommend Da Vinci Art Studio Gallery Jamshoro as an exceptional academy. The atmosphere is warm and inviting, and the teachers are outstanding. They provide clear, step-by-step instruction, expertly guiding students from the very beginning.",
    },
    {
      name: "Google Reviewer",
      initials: "GR",
      date: "Recent",
      review:
        "An absolutely wonderful studio. The instructors are passionate and the environment encourages you to push your creative boundaries. I have grown so much as an artist since joining Da Vinci.",
    },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <section
        id="reviews"
        ref={ref}
        className="relative w-full bg-[#111111] py-32 overflow-hidden"
      >
        {/* Background glow center */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-175 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
          }}
        />

        {/* Large background quote mark */}
        <div
          className="absolute top-16 left-1/2 -translate-x-1/2 text-[#C9A84C]/3 select-none pointer-events-none"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "400px",
            lineHeight: 1,
            fontWeight: 700,
          }}
        >
          "
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

          {/* Section header */}
          <div className="flex flex-col items-center text-center mb-20">
            <div
              className={`flex items-center gap-4 mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <div className="w-8 h-px bg-[#C9A84C]/60" />
              <span
                className="text-[#C9A84C] text-[11px] tracking-[0.3em] uppercase"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                What Students Say
              </span>
              <div className="w-8 h-px bg-[#C9A84C]/60" />
            </div>

            <h2
              className={`text-[#F5ECD7] leading-tight mb-4 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(36px, 5vw, 60px)",
                fontWeight: 700,
                transitionDelay: "150ms",
              }}
            >
              Loved by Every{" "}
              <em className="text-[#C9A84C] not-italic">Artist</em>
            </h2>

            {/* Stars row */}
            <div
              className={`flex items-center gap-1 mt-2 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ transitionDelay: "250ms" }}
            >
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 fill-[#C9A84C]" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span
                className="text-[#F5ECD7]/40 text-xs ml-2 tracking-widest"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                5.0 · 14 Google Reviews
              </span>
            </div>
          </div>

          {/* Featured active review */}
          <div
            className={`relative max-w-3xl mx-auto mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "350ms" }}
          >
            {/* Gold quote mark */}
            <div
              className="text-[#C9A84C] mb-6 leading-none"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "80px",
                lineHeight: 0.8,
              }}
            >
              "
            </div>

            {/* Review text with fade transition */}
            <div className="relative min-h-30">
              {reviews.map((review, i) => (
                <p
                  key={i}
                  className="absolute top-0 left-0 text-[#F5ECD7]/80 leading-relaxed transition-all duration-700"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(20px, 2.5vw, 28px)",
                    fontWeight: 400,
                    fontStyle: "italic",
                    opacity: active === i ? 1 : 0,
                    transform: active === i ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  {review.review}
                </p>
              ))}
            </div>

            {/* Reviewer info */}
            <div className="mt-10 flex items-center gap-4">
              <div
                className="w-12 h-12 bg-[#C9A84C]/15 border border-[#C9A84C]/30 flex items-center justify-center shrink-0"
              >
                <span
                  className="text-[#C9A84C] text-sm font-medium tracking-wider"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {reviews[active].initials}
                </span>
              </div>
              <div>
                <p
                  className="text-[#F5ECD7] text-sm font-medium tracking-wide transition-all duration-500"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {reviews[active].name}
                </p>
                <p
                  className="text-[#F5ECD7]/35 text-xs tracking-widest uppercase mt-0.5"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {reviews[active].date} · Google Review
                </p>
              </div>

              {/* Google icon */}
              <div className="ml-auto">
                <svg className="w-6 h-6 opacity-20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Dots navigation */}
          <div
            className={`flex items-center justify-center gap-3 mb-20 transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: "500ms" }}
          >
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="transition-all duration-300"
              >
                <div
                  className={`h-0.5 transition-all duration-300 ${active === i ? "w-8 bg-[#C9A84C]" : "w-4 bg-[#F5ECD7]/20 hover:bg-[#F5ECD7]/40"}`}
                />
              </button>
            ))}
          </div>

          {/* All review cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reviews.map((review, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
                className={`relative p-6 border cursor-pointer transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${active === i ? "border-[#C9A84C]/50 bg-[#C9A84C]/5" : "border-[#C9A84C]/10 bg-[#1A1A1A] hover:border-[#C9A84C]/25"}`}
                style={{ transitionDelay: `${500 + i * 100}ms` }}
              >
                {/* Active top border */}
                {active === i && (
                  <div className="absolute top-0 left-0 right-0 h-px bg-[#C9A84C]" />
                )}

                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-3 h-3 fill-[#C9A84C]" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Review text */}
                <p
                  className="text-[#F5ECD7]/55 text-[13px] leading-relaxed mb-5 line-clamp-3"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
                >
                  {review.review}
                </p>

                {/* Reviewer */}
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-8 h-8 bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center shrink-0">
                    <span
                      className="text-[#C9A84C] text-[10px] font-medium"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {review.initials}
                    </span>
                  </div>
                  <div>
                    <p
                      className="text-[#F5ECD7]/80 text-[12px] font-medium"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {review.name}
                    </p>
                    <p
                      className="text-[#F5ECD7]/30 text-[10px] tracking-wider uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {review.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Google CTA */}
          <div
            className={`flex justify-center mt-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "900ms" }}
          >
            <a
              href="https://www.google.com/maps/place/DA+VINCI+ART+STUDIO+%26+GALLERY/@25.4076834,68.2703217,13z/data=!4m8!3m7!1s0x394c798d1141e913:0x6a717c6b3f57619d!8m2!3d25.4077289!4d68.2702608!9m1!1b1!16s%2Fg%2F11y609f0rb?entry=ttu&g_ep=EgoyMDI2MDQyNi4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-[#F5ECD7]/40 text-[11px] tracking-[0.2em] uppercase hover:text-[#C9A84C] transition-colors duration-300"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              View all 14 reviews on Google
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