import gokhan from "../assets/team/Gokhan.jpg";
import ekim from "../assets/team/Ekim.jpg";
import asli from "../assets/team/Aslı.jpg";

const members = [
  { id: 1, image: gokhan, role: "Project Manager", name: "Gökhan Özdemir", text: "the quick fox jumps over the lazy dog" },
  { id: 2, image: ekim, role: "Full Stack Developer", name: "Ekim Bensu Akbaş", text: "the quick fox jumps over the lazy dog" },
  { id: 3, image: asli, role: "Full Stack Developer", name: "Aslı Yılmaz", text: "the quick fox jumps over the lazy dog" },
];

export default function TeamPage() {
  return (
    <main className="flex flex-col">
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-[112px]">
        <div className="max-w-[1050px] mx-auto flex flex-col items-center gap-[112px]">
          <div className="flex flex-col items-center gap-[10px] text-center max-w-[864px]">
            <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42]">Meet Our Team</h2>
            <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373] max-w-[469px]">
              Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
            </p>
          </div>

          <div className="w-full flex flex-wrap justify-center gap-[38px]">
            {members.map((member) => (
              <div key={member.id} className="flex flex-col items-center w-[232px] bg-white pt-[30px] pb-[30px] px-[30px] text-center">
                <img src={member.image} alt={member.name} className="w-[126px] h-[126px] rounded-full object-cover" />

                <div className="flex flex-col items-center gap-[10px] pt-[12px]">
                  <h6 className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#23A6F0]">{member.role}</h6>
                  <h5 className="font-montserrat font-bold text-base leading-6 tracking-[0.1px] text-[#252B42]">{member.name}</h5>
                  <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373]">{member.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}