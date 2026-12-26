import React, { useState } from "react";

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <footer className="bg-[#2c2c2c] px-[4%] pt-14 pb-12 text-white">

      {/* Main Footer */}
      <div className="grid grid-cols-12 gap-10">

        {/* Left Section */}
        <div className="col-span-12 lg:col-span-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">

            {/* First Column */}
            <nav className="flex flex-col gap-6 text-[18px] font-medium">
              <a href="#" className="hover:text-[#dfc475]">
                About Us
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                The Leela Magazine
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Press Room
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Gift Card
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Connoisseur Club
              </a>
            </nav>

            {/* Second Column */}
            <nav className="flex flex-col gap-6 text-[18px] font-medium">
              <a href="#" className="hover:text-[#dfc475]">
                Awards
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Careers
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Manage Reservations
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Best Rate Guarantee
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Mahatma Mandir Convention and Exhibition Centre
              </a>
            </nav>

            {/* Third Column */}
            <nav className="flex flex-col gap-6 text-[18px] font-medium">
              <a href="#" className="hover:text-[#dfc475]">
                Sustainability
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Travel Diaries
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Loyalty
              </a>
              <a href="#" className="hover:text-[#dfc475]">
                Contact Us
              </a>
            </nav>

          </div>
        </div>

        {/* Right Section */}
        <div className="col-span-12 flex lg:col-span-4 lg:justify-end">

          <div className="w-full max-w-[395px]">

            {/* Newsletter */}
            <h2 className="font-serif text-[30px] font-normal">
              Subscribe to Newsletter
            </h2>

            <div className="mt-2 flex w-full items-center">

              <input
                type="email"
                placeholder="Enter your email id"
                aria-label="Email address"
                className="h-12 min-w-0 flex-1 border-b border-[#dfc475] bg-transparent text-[16px] text-white outline-none placeholder:text-[#bcbcbc]"
              />

              <button
                type="button"
                className="h-12 cursor-pointer bg-[#dfc475] px-6 text-[16px] text-black transition-all duration-300 hover:bg-[#c5a653] md:w-[150px]"
              >
                Subscribe
              </button>

            </div>

            {/* Social Media */}
            <h2 className="mt-6 font-serif text-[30px] font-normal">
              Follow Us
            </h2>

            <div className="mt-2 flex items-center gap-5">

              {/* Instagram */}
              <a
                href="#"
                aria-label="Instagram"
                className="transition-colors hover:text-[#dfc475]"
              >
                <svg
                  className="h-9 w-9"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="#"
                aria-label="X"
                className="transition-colors hover:text-[#dfc475]"
              >
                <svg
                  className="h-8 w-8"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="#"
                aria-label="YouTube"
                className="transition-colors hover:text-[#dfc475]"
              >
                <svg
                  className="h-10 w-10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.2}
                >
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <path d="M10 8.5L16 12L10 15.5V8.5Z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="transition-colors hover:text-[#dfc475]"
              >
                <svg
                  className="h-9 w-9"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.2}
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M10 22V13H7.5V10H10V8C10 5 12 4 14 4H17V7H15C14 7 13.5 7.5 13.5 8.5V10H17L16.5 13H13.5V22" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="transition-colors hover:text-[#dfc475]"
              >
                <svg
                  className="h-9 w-9"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.3}
                >
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6Z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

            </div>
          </div>
        </div>
      </div>

      {/* Investors Section */}
      <div className="mt-16 flex flex-wrap items-center gap-y-3 border-y border-[#656565] py-6 text-[16px] font-medium">

        <span className="mr-2">Investors:</span>

        <a
          href="#"
          className="pr-3 hover:text-[#dfc475]"
        >
          Leela Palaces Hotels & Resorts Limited (Equity)
        </a>

        <a
          href="#"
          className="border-l border-white px-3 hover:text-[#dfc475]"
        >
          Moonburg Power Private Limited (Debt)
        </a>

        <a
          href="#"
          className="border-l border-white px-3 hover:text-[#dfc475]"
        >
          Tulsi Palace Resort Private Limited (Debt)
        </a>

        <a
          href="#"
          className="border-l border-white px-3 hover:text-[#dfc475]"
        >
          Investor Queries & Grievance
        </a>

      </div>

      {/* Bottom Footer */}
      <div className="mt-5 flex flex-col justify-between gap-5 text-[17px] text-[#a5a5a5] lg:flex-row">

        {/* Copyright */}
        <p>
          ©2026 The Leela Palaces, Hotels and Resorts. All Rights Reserved.
        </p>

        {/* Policies */}
        <div className="flex flex-wrap items-center gap-y-3 lg:mr-[8%]">

          <a href="#" className="pr-3 hover:text-white">
            Privacy Policy
          </a>

          <a
            href="#"
            className="border-l border-[#a5a5a5] px-3 hover:text-white"
          >
            Legal
          </a>

          <a
            href="#"
            className="border-l border-[#a5a5a5] px-3 hover:text-white"
          >
            Terms & Conditions
          </a>

          <a
            href="#"
            className="border-l border-[#a5a5a5] px-3 hover:text-white"
          >
            Change Cookie Preferences
          </a>

          <a
            href="#"
            className="border-l border-[#a5a5a5] pl-3 hover:text-white"
          >
            Security Alert
          </a>

        </div>
      </div>
      {/* Floating Contact Menu */}
<div className="fixed bottom-6 right-6 z-50">

  {/* Contact Options */}
  <div
    className={`absolute bottom-[75px] right-5 flex w-[225px] flex-col gap-9 rounded-xl bg-[#f1f1f1] p-5 shadow-xl transition-all duration-300 ${
      isOpen
        ? "visible translate-y-0 opacity-100"
        : "invisible translate-y-5 opacity-0"
    }`}
  >
    {/* Enquire */}
    <button className="group flex cursor-pointer items-center justify-end gap-8 text-[16px] text-black">
      Enquire

      <span className="flex h-[55px] w-[55px] items-center justify-center rounded-full bg-[#555555] text-white transition duration-300 group-hover:bg-[#a36d46]">
        <svg
          className="h-8 w-8"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
        >
          <rect x="2" y="4" width="20" height="16" />
          <path d="M2 4L12 13L22 4" />
        </svg>
      </span>
    </button>

    {/* Phone Call */}
    <button className="group flex cursor-pointer items-center justify-end gap-8 text-[16px] text-black">
      Phone Call

      <span className="flex h-[55px] w-[55px] items-center justify-center rounded-full bg-[#555555] text-white transition duration-300 group-hover:bg-[#a36d46]">
        <svg
          className="h-8 w-8"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0122 16.92Z"
          />
        </svg>
      </span>
    </button>

    {/* Live Chat */}
    <button className="group flex cursor-pointer items-center justify-end gap-8 text-[16px] text-black">
      Live Chat

      <span className="flex h-[55px] w-[55px] items-center justify-center rounded-full bg-[#555555] text-white transition duration-300 group-hover:bg-[#a36d46]">
        <svg
          className="h-8 w-8"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            d="M5 9H12M5 15H19"
          />
        </svg>
      </span>
    </button>
  </div>

  {/* Main Floating Button */}
  <button
    type="button"
    onClick={() => setIsOpen(!isOpen)}
    aria-label="Toggle contact menu"
    aria-expanded={isOpen}
    className="flex h-[55px] w-[55px] cursor-pointer items-center justify-center rounded-full bg-[#a36d46] text-white shadow-[0_0_35px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#895433]"
  >
    {isOpen ? (
      /* Close Icon */
      <svg
        className="h-8 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth={0.8}
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="11" />
        <path
          stroke="black"
          strokeLinecap="round"
          d="M8 8L16 16M16 8L8 16"
        />
      </svg>
    ) : (
      /* Chat Icon */
      <svg
        className="h-8 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 11.5a9 9 0 01-9 9 10 10 0 01-4-.9L2 22l2-6a9 9 0 1117-4.5Z"
        />
        <path
          strokeLinecap="round"
          d="M8 10H13M8 14H16"
        />
      </svg>
    )}
  </button>

</div>
    </footer>
  );
};

export default Footer;

