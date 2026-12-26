import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-white text-black shadow-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="relative flex h-[90px] w-full items-center justify-between px-5 md:px-10 lg:px-20 my-1">

        {/* Left Section */}
        <div className="flex items-center gap-10 lg:gap-14">

          {/* Hamburger Menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="flex cursor-pointer flex-col gap-[10px]"
            >
              <span className="h-[2px] w-8 bg-current"></span>
              <span className="h-[2px] w-8 bg-current"></span>
              <span className="h-[2px] w-8 bg-current"></span>
            </button>

            {menuOpen && (
              <ul className="absolute top-12 left-0 w-56 bg-white py-3 text-black shadow-lg">
                {["Homepage", "Hotels", "Experiences", "Offers", "About"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        onClick={() => setMenuOpen(false)}
                        className="block px-5 py-3 font-serif text-lg transition-colors hover:bg-[#a36d46] hover:text-white"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            )}
          </div>

          {/* Navigation Links */}
          <div className="hidden items-center gap-11 font-serif text-[22px] lg:flex">

            {/* Hotels Dropdown */}
            <div className="group relative">
              <button className="flex cursor-pointer items-center gap-2 py-4 transition-colors hover:text-[#bd895e]">
                Hotels

                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 9l6 6 6-6"
                  />
                </svg>
              </button>

              <ul className="invisible absolute top-full left-0 w-64 translate-y-2 bg-white py-3 text-lg text-black opacity-0 shadow-lg transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <li>
                  <a
                    href="#delhi"
                    className="block px-5 py-3 hover:bg-[#a36d46] hover:text-white"
                  >
                    The Leela Palace Delhi
                  </a>
                </li>

                <li>
                  <a
                    href="#mumbai"
                    className="block px-5 py-3 hover:bg-[#a36d46] hover:text-white"
                  >
                    The Leela Mumbai
                  </a>
                </li>

                <li>
                  <a
                    href="#udaipur"
                    className="block px-5 py-3 hover:bg-[#a36d46] hover:text-white"
                  >
                    The Leela Palace Udaipur
                  </a>
                </li>
              </ul>
            </div>

            {/* Experiences */}
            <a
              href="#experiences"
              className="transition-colors duration-300 hover:text-[#bd895e]"
            >
              Experiences
            </a>

            {/* Offers */}
            <a
              href="#offers"
              className="transition-colors duration-300 hover:text-[#bd895e]"
            >
              Offers
            </a>
          </div>
        </div>

        {/* Center Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <a href="/">
            <img
              src="/leelu.svg"
              alt="The Leela"
              className={`h-16 w-28 object-contain transition-all duration-500 md:h-[90px] md:w-[155px] ${
                scrolled ? "brightness-0" : "brightness-0 invert"
              }`}
            />
          </a>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5 lg:gap-10">

          {/* Login */}
          <button className="hidden cursor-pointer items-center gap-3 text-lg transition-colors duration-300 hover:text-[#bd895e] md:flex">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0ZM4.5 21v-2.25A4.5 4.5 0 019 14.25h6a4.5 4.5 0 014.5 4.5V21"
              />
            </svg>

            Login
          </button>

          {/* Book Now Button */}
          <a
            href="#booking"
            className="cursor-pointer border border-white/70 bg-[#a36d46] px-3 py-3 font-serif text-xs whitespace-nowrap text-white transition-all duration-300 hover:bg-[#805333] md:px-7 md:py-3 md:text-[19px]"
          >
            BOOK NOW
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;