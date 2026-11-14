import heroImg from "../assets/aboutus/1photo.jpg";
import workImg from "../assets/aboutus/2photo.jpg";
import videoImg from "../assets/aboutus/video.jpg";
import gokhan from "../assets/team/Gokhan.jpg";
import ekim from "../assets/team/Ekim.jpg";
import asli from "../assets/team/Aslı.jpg";
import facebookIcon from "../icons/facebook-blue.svg";
import instagramIcon from "../icons/instagram-blue.svg";
import twitterIcon from "../icons/x-blue.svg";

const stats = [
  { id: 1, value: "15K", label: "Happy Customers" },
  { id: 2, value: "150K", label: "Monthly Visitors" },
  { id: 3, value: "15", label: "Countries Worldwide" },
  { id: 4, value: "100+", label: "Top Partners" },
];

const team = [
  { id: 1, image: gokhan, name: "Gökhan Özdemir", job: "Project Manager" },
  { id: 2, image: ekim, name: "Ekim Bensu", job: "Full Stack Developer" },
  { id: 3, image: asli, name: "Aslı", job: "Full Stack Developer" },
];

export default function AboutPage() {
  return (
    <main className="flex flex-col">
      <section className="w-full bg-white px-4 md:px-8 py-16 md:py-0 md:min-h-[729px] flex items-center">
        <div className="w-full max-w-[1050px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col items-center md:items-start gap-[35px] text-center md:text-left md:max-w-[500px]">
            <h5 className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#252B42]">ABOUT COMPANY</h5>
            <h1 className="font-montserrat font-bold text-[40px] md:text-[58px] leading-[50px] md:leading-[80px] tracking-[0.2px] text-[#252B42]">ABOUT US</h1>
            <p className="font-montserrat text-xl leading-[30px] tracking-[0.2px] text-[#737373]">
              We know how large objects will act, but things on a small scale
            </p>
            <button className="bg-[#23A6F0] text-white rounded-[5px] px-10 py-[15px] font-montserrat font-bold text-sm leading-[22px] tracking-[0.2px]">
              Get Quote Now
            </button>
          </div>

          <div className="relative flex items-center justify-center w-full max-w-[560px] h-[360px] md:h-[600px] overflow-hidden">
            <div className="absolute left-1/2 top-[20px] -translate-x-1/2 w-[300px] h-[300px] md:top-[30px] md:w-[483px] md:h-[483px] rounded-full bg-[#FFE1E3]" />
            <img src={heroImg} alt="About us" className="relative max-w-none w-auto h-[430px] md:h-[694px] mix-blend-multiply" />
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-4 md:px-8 py-14">
        <div className="max-w-[980px] mx-auto flex flex-col md:flex-row gap-8 md:gap-[78px]">
          <div className="flex flex-col gap-[10px] md:w-[375px]">
            <h6 className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#E74040]">Problems trying</h6>
            <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">
              Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
            </h3>
          </div>
          <p className="md:flex-1 md:pt-[34px] font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373]">
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>
      </section>

      <section className="w-full bg-white px-4 md:px-8 py-20">
        <div className="max-w-[930px] mx-auto flex flex-col md:flex-row items-center md:justify-between gap-12">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center text-center">
              <h1 className="font-montserrat font-bold text-[58px] leading-[80px] tracking-[0.2px] text-[#252B42]">{stat.value}</h1>
              <h5 className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">{stat.label}</h5>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full bg-white px-4 md:px-8 py-[112px]">
        <div className="max-w-[1050px] mx-auto flex flex-col items-center gap-[112px]">
          <div className="flex flex-col items-center gap-[10px] text-center max-w-[864px]">
            <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42]">Meet Our Team</h2>
            <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373] max-w-[469px]">
              Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
            </p>
          </div>

          <div className="w-full flex flex-wrap justify-center gap-[30px]">
            {team.map((member) => (
              <div key={member.id} className="flex flex-col w-[316px]">
                <img src={member.image} alt={member.name} className="w-full h-[231px] object-cover" />
                <div className="flex flex-col items-center gap-[10px] pt-[25px] text-center">
                  <h5 className="font-montserrat font-bold text-base leading-6 tracking-[0.1px] text-[#252B42]">{member.name}</h5>
                  <h6 className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">{member.job}</h6>
                  <div className="flex items-center gap-5 pt-[5px]">
                    <img src={facebookIcon} alt="Facebook" className="w-6 h-6" />
                    <img src={instagramIcon} alt="Instagram" className="w-6 h-6" />
                    <img src={twitterIcon} alt="Twitter" className="w-6 h-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-4 md:px-8 py-[112px]">
        <img src={videoImg} alt="Video" className="w-full max-w-[989px] h-auto mx-auto" />
      </section>

      <section className="w-full bg-[#2A7CC7] flex flex-col md:flex-row md:h-[636px]">
        <div className="flex flex-1 items-center px-4 md:pl-8 lg:pl-[195px] py-16">
          <div className="flex flex-col items-center md:items-start gap-[30px] text-center md:text-left md:max-w-[420px]">
            <h5 className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-white">WORK WITH US</h5>
            <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-white">Now Let's grow Yours</h2>
            <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-white">
              The gradual accumulation of information about atomic and small-scale behavior during the first quarter of the 20th
            </p>
            <button className="border border-white text-white rounded-[5px] px-10 py-[15px] font-montserrat font-bold text-sm leading-[22px] tracking-[0.2px]">
              Button
            </button>
          </div>
        </div>
        <img src={workImg} alt="Work with us" className="w-full md:w-[592px] h-[420px] md:h-full object-cover" />
      </section>
    </main>
  );
}