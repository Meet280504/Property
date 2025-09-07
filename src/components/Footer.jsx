// src/components/Footer.jsx
import React from "react";
import ftBg from "../Assets/ft-bg.png"; // adjust path if needed

export default function Footer() {
  return (
    <footer
      className="text-white font-sans"
      style={{
        backgroundColor: "#191919",
        backgroundImage: `linear-gradient(to top, hsl(from #191919 h s l / 0.75), hsl(from #191919 h s l / 0.75)), url(${ftBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "100%",
        backgroundPosition: "bottom center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: logo + description */}
          <div>
            <img
              src="../Assets/logo.png"
              alt="Dubai Desk"
              className="w-56 mb-6"
            />
            <p className="text-sm md:text-base text-gray-200 leading-relaxed">
              Invest In Dubai&apos;s Real Estate From India:
              <br />
              High Yields, Tax-Free Homes, And World-Class Properties.
              <br />
              Start Your Journey Today!
            </p>
          </div>

          {/* Right: 3 columns (Quick Links, Quick Links, Contact) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 items-start">
            <div>
              <h6 className="footer-links-heading text-[#fbbf24] text-lg mb-3">
                Quick Links
              </h6>
              <ul className="footer-links text-sm font-medium">
                <li><a href="#home" className="hover:text-[#fbbf24]">Home</a></li>
                <li><a href="#our-partners" className="hover:text-[#fbbf24]">Our Partners</a></li>
                <li><a href="#why-invest" className="hover:text-[#fbbf24]">Why Invest</a></li>
              </ul>
            </div>

            <div>
              <h6 className="footer-links-heading text-[#fbbf24]  text-lg mb-3">
                Quick Links
              </h6>
              <ul className="footer-links text-sm font-medium">
                <li><a href="#about" className="hover:text-[#fbbf24]">About Us</a></li>
                <li><a href="#charts" className="hover:text-[#fbbf24]">Charts</a></li>
                <li><a href="#enquiry" className="hover:text-[#fbbf24]">Enquire Now</a></li>
              </ul>
            </div>

            <div>
              <h6 className="footer-links-heading text-lg text-[#fbbf24] mb-3">Contact</h6>
              <a
                href="tel:+918080190190"
                className="block font-semibold mb-1"
              >
                +91 8080190190
              </a>

              <a
                href="mailto:dubaidesk@propertypistol.com"
                className="block font-semibold break-words"
              >
                dubaidesk@propertypistol.com
              </a>
            </div>
          </div>
        </div>

        {/* copyright */}
        <p className="mt-8 text-center md:text-right text-sm text-gray-300">
          © Dubai-Desk. 2025. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
