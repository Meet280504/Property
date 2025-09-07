// src/components/WhyInvest.jsx
import React from "react";
import w1 from "../Assets/w1.png";
import w2 from "../Assets/w2.png";
import w3 from "../Assets/w3.png";
import w4 from "../Assets/w4.png";
import w5 from "../Assets/w5.png";
import w6 from "../Assets/w6.png";
import w7 from "../Assets/w7.png";
import w8 from "../Assets/w8.png";

const items = [
  { img: w1, text: "Lifetime Golden Visa", alt: "Lifetime Golden Visa" },
  { img: w2, text: "Safe and stable city", alt: "Safe and stable city" },
  { img: w3, text: "High Rental Yields", alt: "High Rental Yields" },
  { img: w4, text: "Upto 15% rental yields", alt: "Upto 15% rental yields" },
  { img: w5, text: "Robust Economic Growth", alt: "Robust Economic Growth" },
  { img: w6, text: "Tax-Free Income", alt: "Tax-Free Income" },
  { img: w7, text: "Business Hub", alt: "Business Hub" },
  { img: w8, text: "World-Class Infrastructure", alt: "World-Class Infrastructure" },
];

export default function WhyInvest() {
  return (
    <section id="why-invest" className="why text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2
          className="section-heading text-white"
          style={{ "--clr-strip-bg": "#ffffff", "--clr-strip": "var(--clr-p)" }}
        >
          Why to invest in <span className="inline-block">Dubai ?</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-5 mb-4">
          {items.map((it, i) => (
            <div
              key={i}
              className="why-block flex flex-col items-center text-center px-3 py-4"
            >
              <img
                src={it.img}
                alt={it.alt}
                loading="lazy"
                className="why-icon w-20 h-20 object-contain mb-3"
              />
              <p className="text-lg">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
