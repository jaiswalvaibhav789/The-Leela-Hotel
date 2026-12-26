import { useRef } from "react";

const CuratedOffers = () => {
  const carouselRef = useRef(null);

  const offers = [
    {
      id: 1,
      title: "The Joy We Share",
      image: "/curated1.png",
      description:
        "Celebrate the season with luxurious stays and delightful experiences.",
    },
    {
      id: 2,
      title: "The Leela Moments",
      image: "/curated2.png",
      description:
        "Discover extraordinary experiences and unforgettable memories.",
    },
    {
      id: 3,
      title: "Royal Escapes",
      image: "/curated3.png",
      description:
        "Experience the grandeur of Indian luxury and royal hospitality.",
    },
    {
      id: 4,
      title: "Stay More, Save More",
      image: "/curated4.png",
      description:
        "Enjoy exclusive privileges on your extended luxury stay.",
    },
  ];

  const scroll = (direction) => {
    const container = carouselRef.current;

    if (!container || container.children.length < 2) return;

    const width =
      container.children[1].offsetLeft -
      container.children[0].offsetLeft;

    container.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-amber-50">
      <>
      {/* Heading */}
      <div className="bg-amber-50">
        <div className="text-center">
          <h2 className="px-4 font-serif text-2xl font-normal text-[#565656] md:text-[32px]">
            Curated Offers
          </h2>
        </div>

        <div className="flex justify-center m-2 bg-amber-50">
          <img src="/divider-img.svg" alt="" />
        </div>
      </div>

      {/* Images Slider */}
      <div className=" bg-amber-50 relative mx-auto mt-10 w-[92%]">

        {/* Previous Button */}
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Previous offer"
          className="absolute top-[35%] left-2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white/80 text-gray-600 transition duration-300 hover:bg-[#a36d46] hover:text-white lg:-left-12"
        >
          <svg
            className="h-5 w-5"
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

        {/* Offer Cards */}
        <div
          ref={carouselRef}
          className="flex snap-x snap-mandatory  gap-6 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="group w-full shrink-0 snap-start md:w-[calc(50%_-_12px)]"
            >
              {/* Offer Image */}
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Offer Content */}
              <div className="border border-t-0 border-[#e5c376] px-6 py-7 text-center">
                <h3 className="font-serif text-[28px] font-normal text-[#565656]">
                  {offer.title}
                </h3>

                <p className="mt-3 text-[17px] leading-[26px] font-normal text-[#444444]">
                  {offer.description}
                </p>

                {/* Know More Button */}
                <button className="relative mt-7 h-[52px] w-[200px] cursor-pointer border border-[#e6c36a] bg-transparent font-serif text-[20px] text-black transition-all duration-300 hover:bg-[#a36d46] hover:text-white">
                  <span className="absolute -top-[3.5px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-[#e6c36a]"></span>

                  Know more

                  <span className="absolute -bottom-[3.5px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-[#e6c36a]"></span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Next offer"
          className="absolute top-[35%] right-2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white/80 text-gray-600 transition duration-300 hover:bg-[#a36d46] hover:text-white lg:-right-12"
        >
          <svg
            className="h-5 w-5"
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
    </>
    </div>
  );
};

export default CuratedOffers;