import ProductCard from "./ProductCard";
import product1 from "../assets/bestsellers/products1.jpg";
import product2 from "../assets/bestsellers/products2.jpg";
import product3 from "../assets/bestsellers/products3.jpg";
import product4 from "../assets/bestsellers/products4.jpg";
import product5 from "../assets/bestsellers/products5.jpg";
import product6 from "../assets/bestsellers/products6.jpg";
import product7 from "../assets/bestsellers/products7.jpg";
import product8 from "../assets/bestsellers/products8.jpg";

// Renkler TAM class adı olarak yazılıyor, Tailwind sonradan birleştirilen yazıyı bulamaz
const colors = ["bg-[#23A6F0]", "bg-[#23856D]", "bg-[#E77C40]", "bg-[#252B42]"];

// 8 ürünün bilgisi: kartın içeriğini değiştirmek için burayı düzenlersin
const products = [
  { id: 1, image: product1, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", colors },
  { id: 2, image: product2, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", colors },
  { id: 3, image: product3, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", colors },
  { id: 4, image: product4, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", colors },
  { id: 5, image: product5, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", colors },
  { id: 6, image: product6, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", colors },
  { id: 7, image: product7, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", colors },
  { id: 8, image: product8, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", colors },
];

function BestsellerProducts() {
  return (
    <section className="flex flex-col items-center gap-20 px-4 md:px-8 py-20 bg-white">
      {/* Başlık grubu: üç yazı alt alta, ortalı, aralarında 10px */}
      <div className="flex flex-col items-center gap-[10px] text-center max-w-[691px]">
        <h4 className="font-montserrat font-normal text-xl leading-[30px] tracking-[0.2px] text-[#737373]">Featured Products</h4>
        <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">BESTSELLER PRODUCTS</h3>
        <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373]">Problems trying to resolve the conflict between</p>
      </div>

      {/* Kartlar: flex-wrap sığmayanı alt satıra atar */}
      <div className="w-full max-w-[1049px] flex flex-wrap justify-center md:justify-between gap-x-[30px] gap-y-20">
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
          />
        ))}
      </div>
    </section>
  );
}

export default BestsellerProducts;