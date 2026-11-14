import menImg from "../assets/editors/men.jpg";
import womenImg from "../assets/editors/women.jpg";
import accessoriesImg from "../assets/editors/accessories.jpg";
import kidsImg from "../assets/editors/kids.jpg";

function CategoryCard({ image, title, className, labelClass }) {
    return (
        <div className={`relative overflow-hidden ${className}`}>
            <img src={image} alt={title} className="w-full h-full object-cover" />
            <span
                className={`absolute left-6 bottom-6 h-[46px] flex items-center justify-center bg-white text-[#252B42] font-montserrat font-bold text-sm ${labelClass}`}
            >
                {title}
            </span>
        </div>
    );
}

function EditorsPick() {
    return (
        <section className="flex flex-col items-center gap-12 px-4 md:px-8 py-20 bg-[#FAFAFA]">
            <div className="flex flex-col items-center gap-2 text-center">
                <h3 className="font-montserrat font-bold text-2xl text-[#252B42]">EDITOR'S PICK</h3>
                <p className="font-montserrat text-sm text-[#737373]">
                    Problems trying to resolve the conflict between
                </p>
            </div>

            <div className="w-full max-w-[1050px] flex flex-col md:flex-row gap-4 md:gap-[30px] md:h-[500px]">
                <CategoryCard image={menImg} title="MEN" labelClass="w-[168px]" className="h-80 md:h-full md:flex-[510]" />
                <CategoryCard image={womenImg} title="WOMEN" labelClass="w-[134px]" className="h-80 md:h-full md:flex-[240]" />
                <div className="flex flex-col gap-4 md:flex-[240]">
                    <CategoryCard image={accessoriesImg} title="ACCESSORIES" labelClass="w-[170px]" className="h-60 md:h-auto md:flex-1" />
                    <CategoryCard image={kidsImg} title="KIDS" labelClass="w-[118px]" className="h-60 md:h-auto md:flex-1" />
                </div>
            </div>
        </section>
    );
}

export default EditorsPick;