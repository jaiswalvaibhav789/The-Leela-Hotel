const Loyalty = () => {
  return (
    <>
      <div className="grid grid-cols-12 bg-amber-50 p-10">
        <div className="col-span-6">
          {/* Heading */}
          <div className="text-center">
            <h2 className="px-4 font-serif text-2xl font-normal text-[#565656] md:text-[32px]">
              Loyalty & Rewards
            </h2>
          </div>
          
          <div className="flex justify-center">
            <img src="/divider-img.svg" alt="" />
          </div>
          {/* paragraph */}
          <div>
            <p className="text-center text-[#444444] mx-20">
              Elevating relationships with extraordinary benefits. As a Leela DISCOVERY member, enjoy up to 20% savings, complimentary breakfast, and DISCOVERY Dollars Rewards.
            </p>
            
          </div>

          <button className=" ml-20 relative mt-12 h-[52px] w-[200px] cursor-pointer border border-[#e6c36a] bg-transparent font-serif text-[15px] text-black transition-all duration-300 hover:bg-[#a36d46] hover:text-white">
            <span className="absolute -top-[3.5px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-[#e6c36a]"></span>
            Sign in
            <span className="absolute -bottom-[3.5px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-[#e6c36a]"></span>
          </button>

          <button className=" ml-20 relative mt-12 h-[52px] w-[200px] cursor-pointer border border-[#e6c36a] bg-transparent font-serif text-[15px] text-black transition-all duration-300 hover:bg-[#a36d46] hover:text-white">
            <span className="absolute -top-[3.5px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-[#e6c36a]"></span>
            Enroll Now
            <span className="absolute -bottom-[3.5px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-[#e6c36a]"></span>
          </button>
        </div>

        {/* image */}
        <div className="col-span-6">
          <img src="/loyalty.png" alt="" className="w-170 m-10" />
        </div>
      </div>
    </>
  );
};

export default Loyalty;
