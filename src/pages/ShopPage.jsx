import { Link } from "react-router-dom";
import { ChevronRight, LayoutGrid, List } from "lucide-react";
import ProductCard from "../components/ProductCard";
import menImg from "../assets/editors/men.jpg";
import womenImg from "../assets/editors/women.jpg";
import accessoriesImg from "../assets/editors/accessories.jpg";
import kidsImg from "../assets/editors/kids.jpg";
import product1 from "../assets/bestsellers/products1.jpg";
import product2 from "../assets/bestsellers/products2.jpg";
import product3 from "../assets/bestsellers/products3.jpg";
import product4 from "../assets/bestsellers/products4.jpg";
import product5 from "../assets/bestsellers/products5.jpg";
import product6 from "../assets/bestsellers/products6.jpg";
import product7 from "../assets/bestsellers/products7.jpg";
import product8 from "../assets/bestsellers/products8.jpg";

// Geçici görseller: Figma'dan gerçekleri indirince burada değiştir
const categories = [
  { id: 1, name: "CLOTHS", items: 5, image: menImg },
  { id: 2, name: "CLOTHS", items: 5, image: womenImg },
  { id: 3, name: "CLOTHS", items: 5, image: accessoriesImg },
  { id: 4, name: "CLOTHS", items: 5, image: kidsImg },
  { id: 5, name: "CLOTHS", items: 5, image: product7 },
];

// Tam class adı olarak yazılır, Tailwind birleştirilmiş yazıyı bulamaz
const colors = ["bg-[#23A6F0]", "bg-[#23856D]", "bg-[#E77C40]", "bg-[#252B42]"];

// 12 kart için 8 görsel tekrar kullanılıyor
const productImages = [product1, product2, product3, product4, product5, product6, product7, product8, product1, product2, product3, product4];

export default function ShopPage() {
  return (
    <main className="flex flex-col">
      {/* 1. Başlık satırı: Shop solda, breadcrumb sağda */}
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-6">
        <div className="max-w-[1049px] mx-auto flex flex-col md:flex-row items-center md:justify-between gap-4">
          <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">Shop</h3>
          <div className="flex items-center gap-[15px] font-montserrat font-bold text-sm leading-6 tracking-[0.2px]">
            <Link to="/" className="text-[#252B42]">Home</Link>
            <ChevronRight size={16} className="text-[#BDBDBD]" />
            <span className="text-[#737373]">Shop</span>
          </div>
        </div>
      </section>

      {/* 2. Kategori kartları: mobilde alt alta, md ve üstünde yan yana */}
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 pb-12">
        <div className="max-w-[1088px] mx-auto flex flex-col md:flex-row md:justify-between gap-[15px]">
          {categories.map((category) => (
            <div key={category.id} className="relative overflow-hidden h-[223px] md:flex-1 md:max-w-[205px]">
              <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center gap-[10px] text-white font-montserrat">
                <h5 className="font-bold text-base leading-6 tracking-[0.1px]">{category.name}</h5>
                <p className="text-sm leading-6 tracking-[0.2px]">{category.items} Items</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Filtre satırı */}
      <section className="w-full bg-white px-4 md:px-8 py-6">
        <div className="max-w-[1050px] mx-auto flex flex-col md:flex-row items-center md:justify-between gap-6">
          <p className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">Showing all 12 results</p>

          <div className="flex items-center gap-[15px]">
            <span className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">Views:</span>
            <button className="flex items-center justify-center w-[46px] h-[46px] border border-[#ECECEC] rounded-[5px]">
              <LayoutGrid size={16} className="text-[#252B42]" />
            </button>
            <button className="flex items-center justify-center w-[46px] h-[46px] border border-[#ECECEC] rounded-[5px]">
              <List size={16} className="text-[#737373]" />
            </button>
          </div>

          <div className="flex items-center gap-[15px]">
            <select className="h-[50px] w-[141px] bg-[#F9F9F9] border border-[#DDDDDD] rounded-[5px] px-[18px] font-montserrat text-sm text-[#737373]">
              <option>Popularity</option>
              <option>Price</option>
              <option>Newest</option>
            </select>
            <button className="h-[50px] bg-[#23A6F0] text-white rounded-[5px] px-5 font-montserrat font-bold text-sm tracking-[0.2px]">
              Filter
            </button>
          </div>
        </div>
      </section>

      {/* 4. Ürünler ve sayfa numaraları. flex-wrap ile 4'lü satırlar, grid kullanılmıyor */}
      <section className="w-full bg-white px-4 md:px-8 py-12">
        <div className="max-w-[1049px] mx-auto flex flex-col items-center gap-12">
          <div className="w-full flex flex-wrap justify-center md:justify-between gap-x-[30px] gap-y-12">
            {productImages.map((image, index) => (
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

          <div className="flex border border-[#BDBDBD] rounded-md overflow-hidden font-montserrat font-bold text-sm leading-6 tracking-[0.2px] divide-x divide-[#E8E8E8]">
            <button className="px-6 py-6 bg-[#F3F3F3] text-[#BDBDBD]">First</button>
            <button className="px-5 py-6 text-[#23A6F0]">1</button>
            <button className="px-5 py-6 bg-[#23A6F0] text-white">2</button>
            <button className="px-5 py-6 text-[#23A6F0]">3</button>
            <button className="px-6 py-6 text-[#23A6F0]">Next</button>
          </div>
        </div>
      </section>
    </main>
  );
}