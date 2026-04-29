import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.message) return;
    const text = `Hi! My name is ${formData.name}. ${formData.message}${formData.email ? ` (Email: ${formData.email})` : ""}`;
    window.open(`https://wa.me/923002150059?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const info = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      label: "Location",
      value: "A-172, Sindh University Employees CHS, Jamshoro, 76060",
      href: "https://maps.google.com/?q=Da+Vinci+Art+Studio+Jamshoro",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
        </svg>
      ),
      label: "Phone",
      value: "+92 300 2150059",
      href: "tel:+923002150059",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      label: "Hours",
      value: "Opens 12:00 PM · Monday to Saturday",
      href: null,
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
        </svg>
      ),
      label: "Website",
      value: "davincistudiogallery.com",
      href: "https://www.davincistudiogallery.com",
    },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <section
        id="contact"
        ref={ref}
        className="relative w-full bg-[#0E0E0E] py-32 overflow-hidden"
      >
        {/* Background glow */}
        <div
          className="absolute -left-32 bottom-0 w-125 h-125 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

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
                Get In Touch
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
              Visit the{" "}
              <em className="text-[#C9A84C] not-italic">Studio</em>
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
              We would love to welcome you into our creative space. Reach out
              and we will get back to you as soon as possible.
            </p>
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            {/* Left — Info */}
            <div
              className={`flex flex-col gap-8 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
              style={{ transitionDelay: "300ms" }}
            >
              {info.map((item, i) => (
                <div key={i} className="flex items-start gap-5 group">
                  <div className="w-10 h-10 border border-[#C9A84C]/20 bg-[#C9A84C]/5 flex items-center justify-center shrink-0 text-[#C9A84C] transition-all duration-300 group-hover:bg-[#C9A84C]/10 group-hover:border-[#C9A84C]/40">
                    {item.icon}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span
                      className="text-[#F5ECD7]/30 text-[10px] tracking-[0.25em] uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F5ECD7]/75 hover:text-[#C9A84C] transition-colors duration-300"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "15px",
                          fontWeight: 300,
                        }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span
                        className="text-[#F5ECD7]/75"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "15px",
                          fontWeight: 300,
                        }}
                      >
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Divider */}
              <div className="flex items-center gap-4 my-2">
                <div className="flex-1 h-px bg-[#C9A84C]/10" />
              </div>

              {/* WhatsApp direct button */}
              <a
                href="https://wa.me/923002150059"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 border border-[#C9A84C]/20 bg-[#C9A84C]/3 hover:bg-[#C9A84C]/7 hover:border-[#C9A84C]/40 transition-all duration-300"
              >
                <div className="w-10 h-10 bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span
                    className="text-[#F5ECD7]/80 text-sm font-medium group-hover:text-[#C9A84C] transition-colors duration-300"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Message us on WhatsApp
                  </span>
                  <span
                    className="text-[#F5ECD7]/30 text-xs tracking-wider"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    We typically reply within an hour
                  </span>
                </div>
                <svg className="w-4 h-4 text-[#C9A84C]/40 ml-auto group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 12 12" fill="none">
                  <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            {/* Right — Form */}
            <div
              className={`flex flex-col transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
              style={{ transitionDelay: "450ms" }}
            >
              <div className="relative p-8 border border-[#C9A84C]/15 bg-[#111111]">

                {/* Gold corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8">
                  <div className="absolute top-0 left-0 w-full h-px bg-[#C9A84C]/50" />
                  <div className="absolute top-0 left-0 h-full w-px bg-[#C9A84C]/50" />
                </div>
                <div className="absolute bottom-0 right-0 w-8 h-8">
                  <div className="absolute bottom-0 right-0 w-full h-px bg-[#C9A84C]/50" />
                  <div className="absolute bottom-0 right-0 h-full w-px bg-[#C9A84C]/50" />
                </div>

                <h3
                  className="text-[#F5ECD7] mb-8"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "28px",
                    fontWeight: 600,
                  }}
                >
                  Send a Message
                </h3>

                <div className="flex flex-col gap-5">

                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label
                      className="text-[#F5ECD7]/35 text-[10px] tracking-[0.25em] uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ahmed Khan"
                      className="w-full bg-[#0E0E0E] border border-[#C9A84C]/15 text-[#F5ECD7]/80 px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#C9A84C]/50 placeholder:text-[#F5ECD7]/15"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label
                      className="text-[#F5ECD7]/35 text-[10px] tracking-[0.25em] uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="optional"
                      className="w-full bg-[#0E0E0E] border border-[#C9A84C]/15 text-[#F5ECD7]/80 px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#C9A84C]/50 placeholder:text-[#F5ECD7]/15"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label
                      className="text-[#F5ECD7]/35 text-[10px] tracking-[0.25em] uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about yourself or what you'd like to learn..."
                      rows={5}
                      className="w-full bg-[#0E0E0E] border border-[#C9A84C]/15 text-[#F5ECD7]/80 px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#C9A84C]/50 placeholder:text-[#F5ECD7]/15 resize-none"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    onClick={handleSubmit}
                    className={`group relative w-full py-4 text-[12px] font-medium tracking-[0.2em] uppercase transition-all duration-300 overflow-hidden ${sent ? "bg-[#25D366] text-white" : "bg-[#C9A84C] text-[#111111] hover:bg-[#E8C86A]"}`}
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {sent ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Opening WhatsApp...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-3">
                        Send via WhatsApp
                        <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 12 12" fill="none">
                          <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    )}
                  </button>

                  <p
                    className="text-[#F5ECD7]/25 text-[11px] text-center tracking-wide"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Clicking send will open WhatsApp with your message pre-filled
                  </p>
                </div>
              </div>
            </div>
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