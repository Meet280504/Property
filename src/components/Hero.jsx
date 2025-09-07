import React from "react";

export default function Banner() {
  return (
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
  );
}
