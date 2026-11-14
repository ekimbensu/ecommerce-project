import { Link } from "react-router-dom";

function ProductCard({ id, image, title, department, oldPrice, newPrice, colors, imageClass = "h-[427px]" }) {
  return (
    <Link to={`/shop/${id}`} className="flex flex-col w-[239px]">
      <img src={image} alt={title} className={`w-full object-cover ${imageClass}`} />

      <div className="flex flex-col items-center gap-[10px] pt-[25px] px-[25px] pb-[35px] text-center">
        <h5 className="font-montserrat font-bold text-base leading-6 tracking-[0.1px] text-[#252B42]">{title}</h5>
        <p className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">{department}</p>

        <div className="flex gap-[5px] font-montserrat font-bold text-base leading-6 tracking-[0.1px]">
          <span className="text-[#BDBDBD]">{oldPrice}</span>
          <span className="text-[#23856D]">{newPrice}</span>
        </div>

        <div className="flex gap-[6px]">
          {colors.map((color) => (
            <span key={color} className={`w-4 h-4 rounded-full ${color}`} />
          ))}
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;