import { useState } from "react";

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState("Stay");
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = {
    Stay: [
      {
        question: "What sets a stay at The Leela Palaces, Hotels & Resorts apart from other luxury hotels?",
        answer: "The Leela combines Indian hospitality with luxurious accommodation and personalised experiences.",
      },
      {
        question: "Are The Leela hotels a good option for families travelling together?",
        answer: "Contact your preferred hotel to explore family-friendly accommodation and activities.",
      },
      {
        question: "What makes The Leela a special choice for a romantic getaway or honeymoon?",
        answer: "Explore romantic dining, luxurious suites and memorable experiences.",
      },
      {
        question: "Does The Leela provide butler service for guests?",
        answer: "Butler service availability depends on the property and room category.",
      },
      {
        question: "In which key destinations across India can I find a Leela property?",
        answer: "Explore destinations such as Delhi, Mumbai, Bengaluru, Jaipur and Udaipur.",
      },
    ],

    "Experiences & Wellness": [
      {
        question: "What special experiences does The Leela create for couples and honeymooners seeking a romantic getaway?",
        answer: "Explore private dining and personalised romantic experiences.",
      },
      {
        question: "What kinds of wellness and spa experiences can guests enjoy?",
        answer: "Guests can explore spa treatments, yoga and wellness programmes.",
      },
      {
        question: "Do any properties offer dedicated Ayurvedic wellness retreats or programs?",
        answer: "Contact your preferred property for available Ayurvedic programmes.",
      },
    ],

    Dining: [
      {
        question: "What dining options are available at The Leela?",
        answer: "Explore Indian and international dining experiences.",
      },
      {
        question: "Can I reserve a table in advance?",
        answer: "Contact the restaurant directly for table reservations.",
      },
      {
        question: "Are vegetarian and vegan options available?",
        answer: "Contact the restaurant to discuss your dietary preferences.",
      },
    ],

    "Reservations & Support": [
      {
        question: "How can I book a room?",
        answer: "Select your preferred hotel, check-in date and check-out date.",
      },
      {
        question: "How can I cancel my reservation?",
        answer: "Cancellation depends on the terms of your booking.",
      },
    ],

    "Events & Celebrations": [
      {
        question: "Can I organise a wedding at The Leela?",
        answer: "Contact the events team for wedding arrangements.",
      },
      {
        question: "Can I host corporate events?",
        answer: "Contact your preferred hotel to discuss corporate events.",
      },
    ],

    "Offers & Loyalty": [
      {
        question: "How can I find special offers?",
        answer: "Visit the Curated Offers section for available offers.",
      },
      {
        question: "How can I join the loyalty programme?",
        answer: "Visit the loyalty section for membership details.",
      },
    ],

    Brand: [
      {
        question: "What is The Leela known for?",
        answer: "The Leela celebrates Indian luxury, culture and hospitality.",
      },
      {
        question: "Where can I learn more about The Leela?",
        answer: "Visit the About Us section to explore the brand's history.",
      },
    ],
  };

  return (
    <>
      <div className="bg-amber-50 px-10 pb-10">

        {/* Heading */}
        <div className="text-left">
          <h2 className="font-serif text-2xl font-normal text-[#565656] md:text-[32px]">
            FAQs
          </h2>
        </div>

        <div>
          <p className="text-left text-[#444444]">
            Find answers to your frequently asked questions
          </p>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-12">
          <div className="col-span-12 xl:col-span-9">
            <div className="flex flex-wrap justify-evenly gap-2 py-2">
              {Object.keys(faqData).map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setOpenIndex(null);
                  }}
                  className={`cursor-pointer rounded-full border border-[#b8860b] px-8 py-1.5 text-[12px] font-normal transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-[#8b6914] text-white"
                      : "bg-transparent text-black hover:bg-[#8b6914] hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Questions */}
        <div className="mt-8 flex flex-col gap-3">
          {faqData[activeCategory].map((item, index) => (
            <div
              key={item.question}
              className="border border-black/10 bg-[#faf9f2] shadow-sm"
            >
              {/* Question */}
              <button
                type="button"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                aria-expanded={openIndex === index}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-serif text-[18px] text-[#343434]"
              >
                {item.question}

                {/* Dropdown Arrow */}
                <svg
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 9l6 6 6-6"
                  />
                </svg>
              </button>

              {/* Answer */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-[16px] leading-7 text-[#565656]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default FAQ;