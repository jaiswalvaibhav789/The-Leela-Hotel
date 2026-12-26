import { useRef } from "react";

const Experiences = () => {
  const carouselRef = useRef(null);

  const experiences = [
    {
      id: 1,
      image: "/experience1.png",
      logo: "/aujasya.webp",
      title: "Aujasya",
    },
    {
      id: 2,
      image: "/experience2.png",
      logo: "/palace.webp",
      title: "The Leela Palace Trail",
    },
    {
      id: 3,
      image: "/experience3.png",
      logo: "/palace2.webp",
      title: "Luxury Experiences",
    },
    {
      id: 4,
      image: "/experience4.png",
      logo: "/culinary.webp",
      title: "Dining Experiences",
    },
  ];

  const scroll = (direction) => {
    const container = carouselRef.current;

    if (!container || container.children.length < 2) return;

    const width =
      container.children[1].offsetLeft - container.children[0].offsetLeft;

    container.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="bg-amber-50 pt-10">
        {/* Heading */}
        <div className="bg-amber-50">
          <div className="text-center">
            <h2 className="px-4 font-serif text-2xl font-normal text-[#565656] md:text-[32px]">
              Experiences At The Leela
            </h2>
          </div>

          <div className="flex justify-center m-2 bg-amber-50">
            <img src="/divider-img.svg" alt="" />
          </div>
        </div>

        {/* Images Slider */}
        <div className="relative mx-auto mt-8 w-[91%]">
          {/* Previous Button */}
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous experience"
            className="absolute top-[46%] left-2 z-10 flex h-[52px] w-[52px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-[#fdfcf5]/80 text-gray-500 transition duration-300 hover:border-[#e6c36a] hover:text-black xl:-left-16"
          >
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 4L7 12L15 20"
              />
            </svg>
          </button>

          {/* Experience Cards */}
          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {experiences.map((item) => (
              <div
                key={item.id}
                className="group relative w-full shrink-0 snap-start md:w-[calc(50%_-_8px)]"
              >
                {/* Main Image */}
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Bottom Image */}
                <img
                  src={item.logo}
                  alt={item.title}
                  className="absolute bottom-0 left-1/2 h-auto w-[200px] -translate-x-1/2 translate-y-1/2 object-contain"
                />
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next experience"
            className="absolute top-[46%] right-2 z-10 flex h-[52px] w-[52px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e6c36a] bg-[#fdfcf5]/80 text-black transition duration-300 hover:bg-[#a36d46] hover:text-white xl:-right-16"
          >
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 4L17 12L9 20"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};

export default Experiences;
