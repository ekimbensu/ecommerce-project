import facebookBlue from "../icons/facebook-blue.svg";
import instagramBlue from "../icons/instagram-blue.svg";
import xBlue from "../icons/x-blue.svg";

const columns = [
  { title: "Company Info", links: ["About Us", "Carrier", "We are hiring", "Blog"] },
  { title: "Legal", links: ["About Us", "Carrier", "We are hiring", "Blog"] },
  { title: "Features", links: ["Business Marketing", "User Analytic", "Live Chat", "Unlimited Support"] },
  { title: "Resources", links: ["IOS & Android", "Watch a Demo", "Customers", "API"] },
];

function Footer() {
  return (
    <footer className="w-full">
      <div className="w-full bg-[#FAFAFA] px-4 md:px-8">
        <div className="max-w-[1050px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 py-8 md:py-[55px] border-b border-[#E6E6E6]">
          <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">Bandage</h3>
          <div className="flex items-center gap-5">
            <img src={facebookBlue} alt="Facebook" className="w-6 h-6" />
            <img src={instagramBlue} alt="Instagram" className="w-6 h-6" />
            <img src={xBlue} alt="X" className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="w-full bg-white px-4 md:px-8 py-[50px]">
        <div className="max-w-[1050px] mx-auto flex flex-col md:flex-row gap-[30px]">
          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-5 md:w-[148px]">
              <h5 className="font-montserrat font-bold text-base leading-6 tracking-[0.1px] text-[#252B42]">{column.title}</h5>
              <div className="flex flex-col gap-[10px]">
                {column.links.map((link) => (
                  <a key={link} href="#" className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-col gap-5 md:flex-1">
            <h5 className="font-montserrat font-bold text-base leading-6 tracking-[0.1px] text-[#252B42]">Get In Touch</h5>
            <div className="flex flex-col gap-[10px]">
              <form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-[321px]">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="flex-1 min-w-0 h-[58px] bg-[#F9F9F9] border border-[#E6E6E6] rounded-l-[5px] px-5 font-montserrat text-sm leading-7 tracking-[0.2px] text-[#737373]"
                />
                <button
                  type="submit"
                  className="h-[58px] bg-[#23A6F0] text-white rounded-r-[5px] px-6 font-montserrat font-normal text-sm leading-6 tracking-[0.2px]"
                >
                  Subscribe
                </button>
              </form>
              <p className="font-montserrat text-xs leading-4 tracking-[0.2px] text-[#737373]">Lore imp sum dolor Amit</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#FAFAFA] px-4 md:px-8">
        <div className="max-w-[1050px] mx-auto py-[25px]">
          <p className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">
            Made With Love By Finland All Right Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;