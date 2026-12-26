import { useRef, useState } from "react";

const hotels = [
  {
    id: 1,
    name: "The Leela Palace",
    location: "Bengaluru",
    image: "/s1.png",
    category: "Palaces",
  },
  {
    id: 2,
    name: "The Leela Palace",
    location: "Chennai",
    image: "/s2.png",
    category: "Palaces",
  },
  {
    id: 3,
    name: "The Leela Palace",
    location: "Jaipur",
    image: "/s3.png",
    category: "Palaces",
  },
  {
    id: 4,
    name: "The Leela Palace",
    location: "New Delhi",
    image: "/s4.png",
    category: "Palaces",
  },
  {
    id: 5,
    name: "The Leela",
    location: "Mumbai",
    image: "/s1.png",
    category: "Hotels",
  },
  {
    id: 6,
    name: "The Leela Kovalam",
    location: "Kerala",
    image: "/s2.png",
    category: "Resorts",
  },
  {
    id: 7,
    name: "The Leela",
    location: "Gandhinagar",
    image: "/s3.png",
    category: "Hotels",
  },
];

const categories = ["All Hotels", "Palaces", "Hotels", "Resorts"];

const Carousel2 = () => {
  const [active, setActive] = useState("All Hotels");
  const carouselRef = useRef(null);

  const filteredHotels =
    active === "All Hotels"
      ? hotels
      : hotels.filter((hotel) => hotel.category === active);

  const scroll = (direction) => {
    const container = carouselRef.current;
    const cardWidth = container.children[0].offsetWidth;

    container.scrollBy({
      left: direction === "left" ? -(cardWidth + 14) : cardWidth + 14,
      behavior: "smooth",
    });
  };

  const handleCategory = (category) => {
    setActive(category);
    carouselRef.current.scrollLeft = 0;
  };

  return (
    <section
      id="hotels"
      className="w-full overflow-hidden bg-[#fdfcf5] py-10"
    >
      {/* Heading */}
      <div className="text-center">
        <h2 className="px-4 font-serif text-2xl font-normal text-[#565656] md:text-[32px]">
          Luxury Palaces, Hotels & Resorts
        </h2>
      </div>

      {/* Golden Divider */}
      <div className="my-4 flex items-center justify-center">
        <div className="h-px w-24 bg-gradient-to-r from-[#e8ce91] to-[#b88828] md:w-36"></div>

        <svg
          width="60"
          height="25"
          viewBox="0 0 60 25"
          fill="none"
          className="-mx-1 text-[#b88828]"
        >
          <path
            d="M30 12C20 4 4 -2 2 10C0 22 16 24 30 12C44 0 60 3 58 15C56 27 40 20 30 12Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M2 10C18 4 42 24 58 15"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        <div className="h-px w-24 bg-gradient-to-r from-[#b88828] to-[#e8ce91] md:w-36"></div>
      </div>

      {/* Category Tabs */}
      <div className="mt-6 mb-7 flex items-center justify-center gap-2 md:gap-7">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategory(category)}
            className={`cursor-pointer border-b px-2 pb-1 text-sm transition-all duration-300 md:px-4 md:text-[17px] ${
              active === category
                ? "border-black text-black"
                : "border-transparent text-black hover:border-[#b88828] hover:text-[#b88828]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Carousel Container */}
      <div className="relative w-full">

        {/* Previous Button */}
        <button
          onClick={() => scroll("left")}
          aria-label="Previous hotels"
          className="absolute top-[46%] left-2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white/70 text-gray-500 transition-all duration-300 hover:bg-[#a36d46] hover:text-white md:left-3"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 4L7 12L15 20"
            />
          </svg>
        </button>

        {/* Hotel Cards */}
        <div
          ref={carouselRef}
          className="flex snap-x snap-mandatory gap-[14px] overflow-x-auto pl-[3.3%] pr-[3.3%] scroll-pl-[3.3%] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filteredHotels.map((hotel) => (
            <div
              key={hotel.id}
              className="group w-[85vw] shrink-0 cursor-pointer snap-start sm:w-[45vw] lg:w-[29.6vw]"
            >
              {/* Hotel Image */}
              <div className="aspect-[1.045] w-full overflow-hidden">
                <img
                  src={hotel.image}
                  alt={`${hotel.name} ${hotel.location}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                />
              </div>

              {/* Hotel Name */}
              <div className="flex min-h-[66px] flex-col items-center justify-center border border-t-0 border-[#e5c376] bg-[#fdfcf5] py-2 text-center transition-colors duration-300 group-hover:bg-[#f5eddb]">
                <h3 className="font-serif text-[21px] leading-[23px] text-[#626262]">
                  {hotel.name}
                </h3>

                <p className="font-serif text-[21px] leading-[23px] text-[#626262]">
                  {hotel.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={() => scroll("right")}
          aria-label="Next hotels"
          className="absolute top-[46%] right-2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white/70 text-gray-700 transition-all duration-300 hover:bg-[#a36d46] hover:text-white md:right-5"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 4L17 12L9 20"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Carousel2;