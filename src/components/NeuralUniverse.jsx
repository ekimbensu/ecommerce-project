const imageSrc = "/images/neural.png";

function NeuralUniverse() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center md:items-start md:gap-10 lg:gap-[112px]">
        <img
          src={imageSrc}
          alt="Part of the Neural Universe"
          className="w-full max-w-none h-auto shrink-0 md:w-[420px] lg:w-[725px] md:ml-[28px] md:self-start md:mt-0"
        />

        <div className="flex flex-col items-center md:items-start gap-[30px] text-center md:text-left px-8 py-12 md:p-0 md:self-center md:flex-1 md:max-w-[573px]">
          <h5 className="font-montserrat font-bold text-base leading-6 tracking-[0.1px] text-[#BDBDBD]">SUMMER 2020</h5>
          <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42] md:max-w-[375px]">
            Part of the Neural Universe
          </h2>
          <p className="font-montserrat text-xl leading-[30px] tracking-[0.2px] text-[#737373] md:max-w-[376px]">
            We know how large objects will act, but things on a small scale.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-[10px]">
            <button className="bg-[#2DC071] text-white rounded-[5px] px-10 py-[15px] font-montserrat font-bold text-sm leading-[22px] tracking-[0.2px]">
              BUY NOW
            </button>
            <button className="border border-[#2DC071] text-[#2DC071] rounded-[5px] px-10 py-[15px] font-montserrat font-bold text-sm leading-[22px] tracking-[0.2px]">
              READ MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NeuralUniverse;