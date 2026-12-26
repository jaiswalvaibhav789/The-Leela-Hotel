import React, { useState, useEffect } from "react";

const slides = [
  {
    type: "video",
    src: "/slide1.mp4",
    title: "THE JOY WE SHARE",
    description: "Season’s Celebrations • Indulgent Delights • Curated Stays",
  },
  {
    type: "image",
    src: "/slide2.png",
    title: "EXPERIENCE LUXURY",
    description: "Elegant Rooms • Fine Dining • Beautiful Destinations",
  },
  {
    type: "image",
    src: "/slide3.png",
    title: "A ROYAL ESCAPE",
    description: "Timeless Beauty • Royal Hospitality • Luxury Living",
  },
  {
    type: "image",
    src: "/slide4.webp",
    title: "DISCOVER PARADISE",
    description: "Relax • Refresh • Reconnect",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
  if (slides[current].type === "video") return;

  const timer = setTimeout(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, 5000);

  return () => clearTimeout(timer);
}, [current]);

  return (
    <section className="relative h-[100svh] min-h-[650px] w-full overflow-hidden bg-black text-white">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
        >
          {slide.type === "video" ? (
            current === index && (
              <video
                src={slide.src}
                autoPlay
                muted
                playsInline
                onEnded={nextSlide}
                className="h-full w-full object-cover"
              />
            )
          ) : (
            <img
              src={slide.src}
              alt={slide.title}
              className={`h-full w-full object-cover transition-transform duration-[6000ms] ${
                current === index ? "scale-110" : "scale-100"
              }`}
            />
          )}

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30" />
        </div>
      ))}

      

      {/* Hero Content */}
      {/* <div className="absolute top-[18%] left-1/2 z-20 w-[90%] -translate-x-1/2 text-center">
        <h1 className="font-serif text-3xl font-semibold tracking-tight drop-shadow-lg md:text-5xl lg:text-[52px]">
          {current === 0 ? (
            <>
              THE <i>JOY</i> WE SHARE
            </>
          ) : (
            slides[current].title
          )}
        </h1>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm drop-shadow-md md:text-2xl">
          {slides[current].description.split("•").map((item, index) => (
            <span key={index} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d09845]" />
              {item.trim()}
            </span>
          ))}
        </div>

        <a
          href="#offers"
          className="mt-7 inline-block bg-gradient-to-r from-[#986323] via-[#d5a35e] to-[#986323] px-5 py-1 text-lg font-medium transition hover:brightness-125"
        >
          KNOW MORE
        </a>
      </div> */}

      {/* Previous Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute top-1/2 left-4 z-20 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-black/25 backdrop-blur-sm transition duration-300 hover:bg-[#a36d46] md:left-8 md:h-[70px] md:w-[70px]"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path d="M15 4L7 12L15 20" />
        </svg>
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute top-1/2 right-4 z-20 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-black/25 backdrop-blur-sm transition duration-300 hover:bg-[#a36d46] md:right-8 md:h-[70px] md:w-[70px]"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path d="M9 4L17 12L9 20" />
        </svg>
      </button>

      {/* Booking Bar */}
      <div
        id="booking"
        className="absolute bottom-[15%] left-1/2 z-20 hidden w-[88%] -translate-x-1/2 lg:block"
      >
        <div className="grid grid-cols-[1.4fr_1.4fr_1.4fr_0.8fr_0.45fr] gap-3 bg-[#94745f]/65 p-2.5 shadow-xl backdrop-blur-xl">
          {/* Hotel */}
          <select className="h-[52px] cursor-pointer border border-white/80 bg-transparent px-3 outline-none [&>option]:text-black">
            <option>Select a Hotel</option>
            <option>The Leela Palace Delhi</option>
            <option>The Leela Mumbai</option>
            <option>The Leela Palace Udaipur</option>
          </select>

          {/* Date */}
          <button className="flex items-center justify-between border border-white/80 px-3 text-sm xl:text-base">
            <span>Dec 26, 2026 – Dec 27, 2026</span>
            <span>⌄</span>
          </button>

          {/* Guests */}
          <select className="cursor-pointer border border-white/80 bg-transparent px-3 outline-none [&>option]:text-black">
            <option>1 Room, 2 Adults, 0 Children</option>
            <option>1 Room, 1 Adult, 0 Children</option>
            <option>2 Rooms, 4 Adults, 0 Children</option>
          </select>

          {/* Promo Code */}
          <input
            type="text"
            placeholder="Promo Code"
            className="min-w-0 border border-white/80 bg-transparent px-3 outline-none placeholder:text-white"
          />

          {/* Book Button */}
          <button className="relative cursor-pointer border border-[#e6c274] text-lg transition hover:bg-[#a36d46]">
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#e6c274]" />
            BOOK
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#e6c274]" />
          </button>
        </div>

        <p className="mt-1 text-right text-sm">
          <span className="text-[#e6b74c]">✓</span> Best Rate Guarantee
        </p>
      </div>

      {/* Mobile Booking Button */}
      <button className="absolute bottom-24 left-1/2 z-20 w-[85%] -translate-x-1/2 border border-white/70 bg-[#a36d46] py-4 font-serif text-lg lg:hidden">
        CHECK AVAILABILITY
      </button>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-3 w-3 cursor-pointer rounded-full border border-white transition-all duration-300 ${
              current === index
                ? "scale-110 bg-[#c58b43] shadow-lg"
                : "bg-transparent hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
