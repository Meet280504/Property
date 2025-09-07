import React, { useEffect, useRef } from "react";
import intlTelInput from "intl-tel-input";
import "intl-tel-input/build/css/intlTelInput.css";

/*
  NOTE:
  - This is Tailwind-only markup (no Bootstrap).
  - To enable the country-flag + dropdown functionality, see the "intl-tel-input" notes below.
*/

export default function EnquiryForm() {
  const phoneRef = useRef(null);

  useEffect(() => {
    // OPTIONAL: Init intl-tel-input if you included its JS (see instructions below).
    // Example (using CDN script in public/index.html): 
    // if (window.intlTelInput && phoneRef.current) {
    //   window.intlTelInput(phoneRef.current, { initialCountry: "in", separateDialCode: true });
    // }
  }, []);

  useEffect(() => {
  if (phoneRef.current) {
    intlTelInput(phoneRef.current, { initialCountry: "in", separateDialCode: true });
  }
}, []);

  return (
    <div className="container mx-auto pb-5 pt-2 px-4">
      <span id="enquiry" className="block h-0 overflow-hidden"></span>

      <h2
        className="section-heading mb-5 mt-5"
        style={{ "--clr-strip-bg": "#d7d7d7", "--clr-strip": "var(--clr-p)" }}
      >
        Register Now
      </h2>

      <form
        className="open-form"
        action="../server.php"
        method="post"
        aria-label="Register form"
      >
        <input type="hidden" name="gid" value="TK9QJZTL" />
        <div className="form-layout grid grid-cols-1 md:grid-cols-3 gap-[2vw]">
          <input type="hidden" name="pgEnquiryName" value="Dubai Desk Bangalore" />
          <input type="hidden" name="countryCode" value="IN" />
          <input type="hidden" name="capUrl" value="https://dubai-desk.com/bangalore/" />

          <input
            className="w-full p-4 rounded-lg text-lg"
            type="text"
            placeholder="Name"
            required
            name="enq_name"
          />

          <input
            className="w-full p-4 rounded-lg text-lg"
            type="email"
            placeholder="Email"
            required
            name="enq_email"
          />

          <div className="iti iti--allow-dropdown iti--show-flags iti--inline-dropdown relative">
            <div className="iti__country-container">
              <button
                type="button"
                className="iti__selected-country"
                aria-expanded="false"
                aria-label="Selected country"
                aria-haspopup="true"
                title="India: "
              >
                <div className="iti__selected-country-primary flex items-center">
                  <div className="iti__flag iti__in">
                    <span className="iti__a11y-text">India </span>
                  </div>
                  <div className="iti__arrow" aria-hidden="true" />
                </div>
              </button>
            </div>

            {/* actual input used by form. keep id/name same if server expects those names */}
            <input
              type="tel"
              name="mobile"
              id="phonePopup"
              ref={phoneRef}
              placeholder="Mobile No."
              required
              className="w-full p-4 rounded-lg text-lg bg-white/90"
            />
          </div>

          <select
            className="w-full p-4 rounded-lg text-lg bg-white/90"
            required
            name="pfc"
            defaultValue=""
          >
            <option value="" disabled>
              Preferred Configuration ?
            </option>
            <option value="Studio">Studio</option>
            <option value="1 Bed">1 Bed</option>
            <option value="2 Bed">2 Bed</option>
            <option value="3 Bed">3 Bed</option>
            <option value="4 Bed">4 Bed</option>
            <option value="Town House">Town House</option>
            <option value="Villa">Villa</option>
          </select>

          <select
            className="w-full p-4 rounded-lg text-lg bg-white/90"
            required
            name="per"
            defaultValue=""
          >
            <option value="" disabled>
              Purpose ?
            </option>
            <option value="Other">Other</option>
            <option value="Second Home">Second Home</option>
            <option value="Investment">Investment</option>
            <option value="Self Use">Self Use</option>
          </select>

          <select
            className="w-full p-4 rounded-lg text-lg bg-white/90"
            required
            name="inb"
            defaultValue=""
          >
            <option value="" disabled>
              Investment Bracket ?
            </option>
            <option>₹ 1 Cr - ₹ 2 Cr</option>
            <option>₹ 2 Cr - ₹ 3 Cr</option>
            <option>₹ 3 Cr - ₹ 4 Cr</option>
            <option>₹ 4 Cr - ₹ 5 Cr</option>
            <option>Above ₹ 5 Cr</option>
          </select>
        </div>

        <div className="consert mt-4">
          <label className="flex items-start text-[13px] text-gray-400 gap-3 max-w-[600px] m-auto">
            <input
              type="checkbox"
              defaultChecked
              required
              className="mt-1 w-4 h-4 rounded"
              id="consentMain"
            />
            <span>
              I Consent to The Processing of Provided Data According To{" "}
              <a href="../privacy-policy.php" target="_blank" rel="noreferrer" className="underline">
                Privacy Policy | Terms &amp; Conditions
              </a>
              , I Authorize Tax-Free Homes and its representatives to Call, SMS, Email or WhatsApp Me
              About Its Products and Offers. This Consent Overrides Any Registration For DNC/NDNC.
            </span>
          </label>
        </div>

        <div className="flex items-center justify-center mt-6">
          <button
            className="site-btn text-uppercase px-6 py-3 rounded-full border-2 border-[#fbbf24] bg-[#ffffff] text-[##000000] uppercase font-medium flex items-center gap-2"
            name="submit"
            type="submit"
            style={{ "--clr-btn": "var(--clr-p)" }}
          >
            Book Now
            <span className="icon inline-block rounded-full border-2 p-1 border-[#fbbf24]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
              </svg>
            </span>
          </button>
        </div>

        <input type="hidden" name="mobileExt" value="+91" />
      </form>

      {/* Floating scroll-form (keeps your original structure) */}
      {/* <div className="scroll-form fixed top-[35%] right-[-10rem] lg:right-[-22rem]">
        <a href="#enquiry" className="btn-scroll-form inline-flex items-center gap-2">
          <span>Enquire Now</span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"></path>
          </svg>
        </a> */}

        {/* Hidden popup form (kept for your original behavior) */}
        {/* <form action="../server.php" method="post" className="shadow opacity-0">
          <input type="hidden" name="gid" value="TK9QJZTL" />
          <input className="w-full p-3 rounded mb-2" type="text" placeholder="Name" required name="enq_name" />
          <input className="w-full p-3 rounded mb-2" type="tel" placeholder="Mobile No." required id="phonePopup2" name="mobile" />
          <input className="w-full p-3 rounded mb-2" type="email" placeholder="Email Address" required name="enq_email" />
          <label className="flex items-start text-[12px] text-gray-400 gap-2 max-w-[350px] m-auto">
            <input type="checkbox" defaultChecked required className="mt-1 w-4 h-4" id="customCheck3" />
            <span>I Consent to The Processing of Provided Data According To <a href="../privacy-policy.php" target="_blank" rel="noreferrer" className="underline">Privacy Policy | Terms &amp; Conditions</a>...</span>
          </label>
          <button className="site-btn text-uppercase mt-3 px-4 py-2 rounded bg-[var(--clr-p)] text-[var(--clr-p-t)] uppercase">Submit</button>
        </form>
      </div> */}
    </div>
  );
}
