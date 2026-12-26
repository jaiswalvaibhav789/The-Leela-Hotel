const About = () => {
  return (
    <>
      <div className="grid grid-cols-12 bg-amber-50">
        <div className="col-span-6">
          {/* Heading */}
          <div className="text-center">
            <h2 className="px-4 font-serif text-2xl font-normal text-[#565656] md:text-[32px]">
              About The Leela
            </h2>
          </div>
          
          <div className="flex justify-center">
            <img src="/divider-img.svg" alt="" />
          </div>
          {/* paragraph */}
          <div>
            <p className="text-center text-[#444444] mx-20">
              The keeper of grand legacies. The custodian of rich cultures. The
              epitome of true Indian luxury, where every space is a celebration
              of India's rich heritage, expressed through our opulent
              architecture, intricate art and gracious service.
            </p>
            <br />
            <p className="text-center text-[#444444] mx-20">
              Rooted in the philosophy of Atithi Devo Bhava - Guest is God,
              every experience is thoughtfully curated to honour our guests with
              warmth, splendour and timeless elegance.
            </p>
          </div>

          <button className=" ml-20 relative mt-12 h-[52px] w-[200px] cursor-pointer border border-[#e6c36a] bg-transparent font-serif text-[15px] text-black transition-all duration-300 hover:bg-[#a36d46] hover:text-white">
            <span className="absolute -top-[3.5px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-[#e6c36a]"></span>
            Read more
            <span className="absolute -bottom-[3.5px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-[#e6c36a]"></span>
          </button>
        </div>

        {/* image */}
        <div className="col-span-6">
          <img src="/about1.png" alt="" className="w-170 m-10" />
        </div>
      </div>
    </>
  );
};

export default About;
