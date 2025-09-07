// Menu.jsx
import React, { useEffect, useRef, useState } from "react";
import logo from "../Assets/logo.png";

export default function Menu() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    const onClickOutside = (e) => {
      if (open && panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClickOutside);
    };
  }, [open]);

  const logoPath = logo;

  const linksLeft = [
    { id: "link1", href: "#home", label: "Home" },
    { id: "link2", href: "#our-partners", label: "Our Partners" },
    { id: "link3", href: "#why-invest", label: "Why Invest?" },
  ];
  const linksRight = [
    { id: "link4", href: "#about", label: "ABOUT US" },
    { id: "link5", href: "#charts", label: "ROI Maximized" },
    { id: "link6", href: "#enquiry", label: "Enquiry Now" },
  ];

  return (
    <header className="menu bg-transparent">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-8  ">
          {/* Mobile: logo + menu button */}
          <div className="flex items-center gap-3 md:hidden">
            <img src={logoPath} alt="logo" className="h-20" />
          </div>

          <button
            onClick={() => setOpen((s) => !s)}
            className="md:hidden p-2 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {/* hamburger */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Desktop nav (centered logo) */}
          <nav className="hidden md:flex items-center w-full justify-between" role="navigation" aria-label="Main navigation">
            <div className="flex items-center gap-6">
              {linksLeft.map((l) => (
                <a key={l.id} id={l.id} href={l.href} className="text-lg font-semibold hover:text-[#ffbf24] ">
                  {l.label}
                </a>
              ))}
            </div>

            <img src={logoPath} alt="logo" className="h-16" />

            <div className="flex items-center gap-6">
              {linksRight.map((l) => (
                <a key={l.id} id={l.id} href={l.href} className="text-lg font-semibold hover:text-[#ffbf24] ">
                  {l.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile overlay + sliding panel */}
      {/* semi-transparent overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />

      <aside
        id="mobile-menu"
        ref={panelRef}
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-white shadow-lg transform transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <img src={logoPath} alt="logo" className="h-8" />
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-4 py-6 space-y-4">
          {[...linksLeft, ...linksRight].map((l) => (
            <a
              key={l.id}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-gray-700 hover:text-indigo-600"
            >
              {l.label}
            </a>
          ))}
        </div>
      </aside>
    </header>
  );
}

// import React from "react";

// export default function Banner() {
  // return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      {/* Video Background */}
      <video
        poster="https://pp-mailer.s3.ap-south-1.amazonaws.com/extras/platter-site/dubai/b.webp"
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted 
        playsInline
      >
        <source
          src="https://pp-mailer.s3.ap-south-1.amazonaws.com/extras/platter-site/dubai/lp-bg-mob.mp4"
          type="video/mp4"
          media="(max-width:640px)"
        />
        <source
          src="https://pp-mailer.s3.ap-south-1.amazonaws.com/extras/platter-site/dubai/lp-bg.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 text-white">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
          DUBAI <span className="uppercase block">COMES TO Bangalore</span>
        </h1>
        <h2 className="mt-4 text-lg sm:text-xl md:text-2xl font-medium">
          Feel at Home Exploring TAX-FREE HOMES.
        </h2>

        {/* Scroll Down Icon */}
        <a
          href="#our-partners"
          className="mt-12 flex flex-col items-center animate-bounce"
        >
          <div className="w-3 h-3 border-b-2 border-r-2 border-white rotate-45 mb-1"></div>
          <div className="w-3 h-3 border-b-2 border-r-2 border-white rotate-45 mb-1"></div>
          <div className="w-3 h-3 border-b-2 border-r-2 border-white rotate-45 mb-2"></div>
          <span className="text-sm sm:text-base">Scroll down</span>
        </a>
      </div>
    </section>
//   );
// }

