import twitterIcon from "../icons/x-grey.svg";
import facebookIcon from "../icons/facebook-grey.svg";
import instagramIcon from "../icons/instagram-grey.svg";
import linkedinIcon from "../icons/linkedin.svg";

export default function ContactPage() {
  return (
    <main className="flex flex-col">
      <section className="w-full bg-white px-4 md:px-8 py-[112px]">
        <div className="max-w-[607px] mx-auto flex flex-col items-center gap-[30px] text-center">
          <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42] max-w-[264px] md:max-w-[479px]">
            Get answers to all your questions.
          </h2>

          <p className="font-montserrat text-xl leading-[30px] tracking-[0.2px] text-[#737373] max-w-[287px] md:max-w-[607px]">
            Problems trying to resolve the conflict between the two major realms of Classical physics:
          </p>

          <button className="bg-[#23A6F0] text-white rounded-[5px] px-10 py-[15px] font-montserrat font-bold text-sm leading-[22px] tracking-[0.2px]">
            CONTACT OUR COMPANY
          </button>

          <div className="flex items-center gap-[34px] p-[10px]">
            <a href="#"><img src={twitterIcon} alt="Twitter" className="w-[30px] h-[30px]" /></a>
            <a href="#"><img src={facebookIcon} alt="Facebook" className="w-[30px] h-[30px]" /></a>
            <a href="#"><img src={instagramIcon} alt="Instagram" className="w-[30px] h-[30px]" /></a>
            <a href="#"><img src={linkedinIcon} alt="LinkedIn" className="w-[30px] h-[30px]" /></a>
          </div>
        </div>
      </section>
    </main>
  );
}