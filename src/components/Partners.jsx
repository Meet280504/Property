// PartnersCarousel.jsx

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import i2 from "../Assets/l2.png";
import i3 from "../Assets/l3.png";
import i4 from "../Assets/l4.png";
import i5 from "../Assets/l5.png";
import i8 from "../Assets/l8.png";
import i9 from "../Assets/l9.png";
import i10 from "../Assets/l10.png";
import i11 from "../Assets/l11.png";

// SwiperCore.use([Autoplay, Navigation]);

// -------------------------
// OPTION A: If your logos live in `public/assets/img/dev-logos/`
// -------------------------
const publicLogos = [
  { img: i2 },
  { img: i3 },
  { img: i4 },
  { img: i5 },
  { img: i8 },
  { img: i9 },
  { img: i10 },
  { img: i11 },
];


export default function PartnersCarousel({ usePublic = true }) {
  const logos = usePublic ? publicLogos : /* srcLogos */ publicLogos; // change to srcLogos if using imports

  return (
    <section id="our-partners" className="partners py-12 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2
          className="section-heading mx-auto mb-8"
          style={{ "--clr-strip-bg": "#ffffff", "--clr-strip": "var(--clr-p)" }}
        >
          Our Partners
        </h2>

        <div className="w-full">
          <Swiper
            modules={[Autoplay, Navigation]}
            slidesPerView={2}
            spaceBetween={12}
            loop={true}
            autoplay={{ delay: 1800, disableOnInteraction: false }}
            navigation={true}
            breakpoints={{
              640: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 5 },
              1280: { slidesPerView: 6 },
            }}
            aria-live="polite"
          >
            {logos.map((src, i) => (
              <SwiperSlide key={i} className="flex items-center justify-center">
                <div className="flex flex-col items-center gap-3 p-2">
                  <img
                    src={src.img}
                    alt={`partner-${i}`}
                    loading="lazy"
                    className="w-36 h-20 object-contain"
                  />
                  <span className="text-xs text-gray-300">{/* optional caption - remove if not needed */}</span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

