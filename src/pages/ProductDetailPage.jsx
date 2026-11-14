import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star, Heart, ShoppingCart, Eye } from "lucide-react";
import ProductCard from "../components/ProductCard";
import product1 from "../assets/bestsellers/products1.jpg";
import product2 from "../assets/bestsellers/products2.jpg";
import product3 from "../assets/bestsellers/products3.jpg";
import product4 from "../assets/bestsellers/products4.jpg";
import product5 from "../assets/bestsellers/products5.jpg";
import product6 from "../assets/bestsellers/products6.jpg";
import product7 from "../assets/bestsellers/products7.jpg";
import product8 from "../assets/bestsellers/products8.jpg";

const images = [product1, product2, product3, product4, product5, product6, product7, product8];
const colors = ["bg-[#23A6F0]", "bg-[#23856D]", "bg-[#E77C40]", "bg-[#252B42]"];
const listItems = ["the quick fox jumps over the lazy dog", "the quick fox jumps over the lazy dog", "the quick fox jumps over the lazy dog", "the quick fox jumps over the lazy dog"];
const paragraph = "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.";

export default function ProductDetailPage() {
  // URL'deki /shop/3 kısmından 3'ü alır, ürüne göre ana görseli seçer
  const { productId } = useParams();
  const mainIndex = Math.max(0, (Number(productId) || 1) - 1) % images.length;
  const gallery = [images[mainIndex], images[(mainIndex + 1) % images.length]];
  const [active, setActive] = useState(0);

  const prev = () => setActive((active + gallery.length - 1) % gallery.length);
  const next = () => setActive((active + 1) % gallery.length);

  return (
    <main className="flex flex-col">
      {/* 1. Breadcrumb */}
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-6">
        <div className="max-w-[1050px] mx-auto flex items-center gap-[15px] font-montserrat font-bold text-sm leading-6 tracking-[0.2px]">
          <Link to="/" className="text-[#252B42]">Home</Link>
          <ChevronRight size={16} className="text-[#BDBDBD]" />
          <Link to="/shop" className="text-[#737373]">Shop</Link>
        </div>
      </section>

      {/* 2. Galeri + ürün bilgisi: mobilde alt alta, md ve üstünde yan yana */}
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 pb-12">
        <div className="max-w-[1050px] mx-auto flex flex-col md:flex-row gap-[30px]">
          {/* Galeri */}
          <div className="flex flex-col gap-[19px] w-full md:w-[506px]">
            <div className="relative">
              <img src={gallery[active]} alt="Floating Phone" className="w-full h-[350px] md:h-[450px] object-cover" />
              <button onClick={prev} className="absolute left-6 top-1/2 -translate-y-1/2 text-white">
                <ChevronLeft size={48} strokeWidth={1.5} />
              </button>
              <button onClick={next} className="absolute right-6 top-1/2 -translate-y-1/2 text-white">
                <ChevronRight size={48} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex gap-[19px]">
              {gallery.map((image, index) => (
                <button key={index} onClick={() => setActive(index)} className={index === active ? "" : "opacity-50"}>
                  <img src={image} alt="" className="w-[100px] h-[75px] object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Ürün bilgisi */}
          <div className="flex flex-col gap-[10px] md:flex-1 md:p-6">
            <h4 className="font-montserrat font-normal text-xl leading-[30px] tracking-[0.2px] text-[#252B42]">Floating Phone</h4>

            <div className="flex items-center gap-[10px]">
              <div className="flex gap-[5px]">
                {[1, 2, 3, 4].map((n) => (
                  <Star key={n} size={22} className="fill-[#F3CD03] text-[#F3CD03]" />
                ))}
                <Star size={22} className="text-[#F3CD03]" />
              </div>
              <span className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">10 Reviews</span>
            </div>

            <h5 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42] py-[10px]">$1,139.33</h5>

            <p className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px]">
              <span className="text-[#737373]">Availability : </span>
              <span className="text-[#23A6F0]">In Stock</span>
            </p>

            <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#858585] pt-[30px] pb-[30px] border-b border-[#BDBDBD]">
              {paragraph}
            </p>

            <div className="flex gap-[10px] pt-[30px]">
              {colors.map((color) => (
                <span key={color} className={`w-[30px] h-[30px] rounded-full ${color}`} />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-[10px] pt-[40px]">
              <button className="bg-[#23A6F0] text-white rounded-[5px] px-5 py-[10px] font-montserrat font-bold text-sm leading-6 tracking-[0.2px]">
                Select Options
              </button>
              <button className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E8E8E8] bg-white">
                <Heart size={18} className="text-[#252B42]" />
              </button>
              <button className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E8E8E8] bg-white">
                <ShoppingCart size={18} className="text-[#252B42]" />
              </button>
              <button className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E8E8E8] bg-white">
                <Eye size={18} className="text-[#252B42]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sekmeler ve açıklama */}
      <section className="w-full bg-white px-4 md:px-8 pb-12">
        <div className="max-w-[1050px] mx-auto flex flex-col">
          <div className="flex flex-wrap justify-center gap-x-[30px] gap-y-2 border-b border-[#ECECEC] py-6 font-montserrat font-bold text-sm leading-6 tracking-[0.2px]">
            <button className="text-[#737373] underline">Description</button>
            <button className="text-[#737373]">Additional Information</button>
            <button className="text-[#737373]">Reviews (0)</button>
          </div>

          <div className="flex flex-col md:flex-row gap-[30px] pt-8">
            <img src={images[2]} alt="" className="w-full md:w-[332px] h-[300px] md:h-[392px] object-cover" />

            <div className="flex flex-col gap-[25px] md:flex-1">
              <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">the quick fox jumps over the lazy dog</h3>
              <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373]">{paragraph}</p>
              <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373]">{paragraph}</p>
              <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373]">{paragraph}</p>
            </div>

            <div className="flex flex-col gap-[25px] md:flex-1">
              <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">the quick fox jumps over the lazy dog</h3>
              <div className="flex flex-col gap-[10px]">
                {listItems.map((item, index) => (
                  <div key={index} className="flex items-center gap-[10px] font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">
                    <ChevronRight size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bestseller ürünleri: 8 kart, flex-wrap ile 4'lü satırlar */}
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-12">
        <div className="max-w-[1049px] mx-auto flex flex-col gap-6">
          <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42] pb-6 border-b border-[#ECECEC]">
            BESTSELLER PRODUCTS
          </h3>
          <div className="w-full flex flex-wrap justify-center md:justify-between gap-x-[30px] gap-y-[30px]">
            {images.map((image, index) => (
              <ProductCard
                key={index}
                id={index + 1}
                image={image}
                title="Graphic Design"
                department="English Department"
                oldPrice="$16.48"
                newPrice="$6.48"
                colors={colors}
                imageClass="h-[300px]"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}