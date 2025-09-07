// src/components/AboutExpo.jsx
import React from "react";
import expoImg from "../Assets/expo-about.jpg";

export default function AboutExpo() {
  return (
    <section id="about" className="about-expo py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Image column (md:5) */}
          <div className="md:col-span-5">
            <div className="about-expo-img overflow-hidden rounded-lg">
              <img
                // src="/assets/img/expo-about.jpg"
                src={expoImg}
                alt="Expo about"
                loading="lazy"
                className="w-full h-auto object-cover border-4 border-[#fbbf24] rounded-3xl items-center justify-center text-center"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <h2
              className="section-heading mb-4 mt-2"
              style={{ "--clr-strip-bg": "#d7d7d7", "--clr-strip": "var(--clr-p)" }}
            >
              About Dubai Desk
            </h2>

            <p className="font-semibold text-2xl mb-3">
              Explore Dubai's premier real estate opportunities right here in India!
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              Introducing Dubai Desk by PropertyPistol, a one-stop end-to-end India-based service built to help home buyers invest in Dubai. From market analysis to investment hotspots, to managing all the legal work, paperwork, and even virtual site visits. Dubai Desk manages everything, remotely, and it’s completely transparent, verified, and personalised! Get expert guidance, verified builder access, and full support, without flying to Dubai or figuring it out alone. Whether it’s your first international property or part of a growing portfolio, Dubai Desk ensures you invest smart, safe, and stress-free!
            </p>

            {/* Optional button (uncomment if needed)
            <div className="mt-6">
              <button className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[var(--clr-p)] text-[var(--clr-p-t)] uppercase font-medium">
                Read More
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"/>
                </svg>
              </button>
            </div>
            */}
          </div>
        </div>
      </div>
    </section>
  );
}
