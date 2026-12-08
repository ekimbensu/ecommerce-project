import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { ChevronRight, LayoutGrid, List } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { categoryPath, genderLabel, topCategories } from "../utils/categoryHelpers";
import products1 from "../assets/bestsellers/products1.jpg";
import products2 from "../assets/bestsellers/products2.jpg";
import products3 from "../assets/bestsellers/products3.jpg";
import products4 from "../assets/bestsellers/products4.jpg";
import products5 from "../assets/bestsellers/products5.jpg";
import products6 from "../assets/bestsellers/products6.jpg";
import products7 from "../assets/bestsellers/products7.jpg";
import products8 from "../assets/bestsellers/products8.jpg";

const images = [products1, products2, products3, products4, products5, products6, products7, products8];
const colors = ["bg-[#23A6F0]", "bg-[#23856D]", "bg-[#E77C40]", "bg-[#252B42]"];

const products = Array.from({ length: 12 }, (_, index) => ({
  id: String(index + 1),
  image: images[index % images.length],
  title: "Graphic Design",
  department: "English Department",
  oldPrice: "$16.48",
  newPrice: "$6.48",
  colors,
}));

export default function ShopPage() {
  const { categoryId } = useParams();
  const categories = useSelector((state) => state.product.categories);
  const category = categoryId ? categories.find((item) => String(item.id) === categoryId) : null;
  const top = topCategories(categories);

  return (
    <main className="flex flex-col">
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-6">
        <div className="max-w-[1049px] mx-auto flex flex-col md:flex-row items-center md:justify-between gap-4">
          <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">Shop</h3>
          <div className="flex items-center gap-[15px] font-montserrat font-bold text-sm leading-6 tracking-[0.2px]">
            <Link className="text-[#252B42]" to="/">Home</Link>
            <ChevronRight size={16} className="text-[#BDBDBD]" />
            {category ? (
              <>
                <Link className="text-[#252B42]" to="/shop">Shop</Link>
                <ChevronRight size={16} className="text-[#BDBDBD]" />
                <span className="text-[#252B42]">{genderLabel(category.gender)}</span>
                <ChevronRight size={16} className="text-[#BDBDBD]" />
                <span className="text-[#737373]">{category.title}</span>
              </>
            ) : (
              <span className="text-[#737373]">Shop</span>
            )}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 pb-12">
        <div className="max-w-[1088px] mx-auto flex flex-col md:flex-row md:justify-between gap-[15px]">
          {top.length === 0
            ? Array.from({ length: 5 }, (_, index) => (
                <div key={index} className="h-[223px] md:flex-1 md:max-w-[205px] bg-[#E8E8E8] animate-pulse" />
              ))
            : top.map((item) => (
                <Link
                  key={item.id}
                  to={categoryPath(item)}
                  className="relative overflow-hidden h-[223px] md:flex-1 md:max-w-[205px]"
                >
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center gap-[10px] text-white font-montserrat">
                    <h5 className="font-bold text-base leading-6 tracking-[0.1px]">{item.title}</h5>
                    <p className="text-sm leading-6 tracking-[0.2px]">{genderLabel(item.gender)} · {item.rating}</p>
                  </div>
                </Link>
              ))}
        </div>
      </section>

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

      <section className="w-full bg-white px-4 md:px-8 py-12">
        <div className="max-w-[1049px] mx-auto flex flex-col items-center gap-12">
          <div className="w-full flex flex-wrap justify-center md:justify-between gap-x-[30px] gap-y-12">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                title={product.title}
                department={product.department}
                oldPrice={product.oldPrice}
                newPrice={product.newPrice}
                colors={product.colors}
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