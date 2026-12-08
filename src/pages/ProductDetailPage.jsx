import { useEffect, useState } from "react";
import { Link, useHistory, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { ArrowLeft, ChevronLeft, ChevronRight, Eye, Heart, Loader2, ShoppingCart, Star } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { fetchProduct, fetchStates } from "../store/actions/productActions";
import { addToCart } from "../store/actions/shoppingCartActions";
import { categoryPath, genderLabel, productPath } from "../utils/categoryHelpers";

const colors = ["bg-[#23A6F0]", "bg-[#23856D]", "bg-[#E77C40]", "bg-[#252B42]"];

const formatPrice = (price) =>
  `$${Number(price).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function ProductDetailPage() {
  const dispatch = useDispatch();
  const history = useHistory();
  const { productId } = useParams();
  const { product, productList, categories, fetchState } = useSelector((state) => state.product);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
    dispatch(fetchProduct(productId));
  }, [dispatch, productId]);

  const goBack = () => {
    if (history.length > 1) history.goBack();
    else history.push("/shop");
  };

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success("Product added to cart");
  };

  const ready = Boolean(product) && String(product.id) === String(productId);
  const isFailed = fetchState === fetchStates.FAILED && !ready;
  const isLoading = !ready && !isFailed;

  const category = ready ? categories.find((item) => item.id === product.category_id) : null;
  const images = ready && Array.isArray(product.images) ? product.images : [];
  const bestsellers = ready
    ? [...productList]
        .filter((item) => item.id !== product.id)
        .sort((a, b) => b.sell_count - a.sell_count)
        .slice(0, 8)
    : [];

  const details = ready
    ? [
        ["Category", category ? `${genderLabel(category.gender)} ${category.title}` : "-"],
        ["Stock", product.stock],
        ["Sold", product.sell_count],
        ["Rating", Number(product.rating).toFixed(2)],
      ]
    : [];

  return (
    <main className="flex flex-col">
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-6">
        <div className="max-w-[1050px] mx-auto flex flex-col gap-4">
          <button
            onClick={goBack}
            className="flex items-center gap-2 w-fit font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#23A6F0] cursor-pointer"
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <div className="flex flex-wrap items-center gap-[15px] font-montserrat font-bold text-sm leading-6 tracking-[0.2px]">
            <Link className="text-[#252B42]" to="/">Home</Link>
            <ChevronRight size={16} className="text-[#BDBDBD]" />
            <Link className={category ? "text-[#252B42]" : "text-[#737373]"} to="/shop">Shop</Link>
            {category && (
              <>
                <ChevronRight size={16} className="text-[#BDBDBD]" />
                <span className="text-[#252B42]">{genderLabel(category.gender)}</span>
                <ChevronRight size={16} className="text-[#BDBDBD]" />
                <Link className="text-[#737373]" to={categoryPath(category)}>{category.title}</Link>
              </>
            )}
          </div>
        </div>
      </section>

      {isLoading && (
        <section className="w-full bg-[#FAFAFA] px-4 md:px-8 pb-12">
          <div className="max-w-[1050px] mx-auto flex items-center justify-center min-h-[450px]">
            <Loader2 size={56} className="animate-spin text-[#23A6F0]" />
          </div>
        </section>
      )}

      {isFailed && (
        <section className="w-full bg-[#FAFAFA] px-4 md:px-8 pb-12">
          <div className="max-w-[1050px] mx-auto flex flex-col items-center justify-center gap-4 min-h-[450px]">
            <p className="font-montserrat font-bold text-base text-[#E74040]">Product could not be loaded.</p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => dispatch(fetchProduct(productId))}
                className="h-[50px] bg-[#23A6F0] text-white rounded-[5px] px-8 font-montserrat font-bold text-sm tracking-[0.2px]"
              >
                Try again
              </button>
              <button
                onClick={goBack}
                className="h-[50px] border border-[#23A6F0] text-[#23A6F0] rounded-[5px] px-8 font-montserrat font-bold text-sm tracking-[0.2px]"
              >
                Back
              </button>
            </div>
          </div>
        </section>
      )}

      {ready && (
        <>
          <section className="w-full bg-[#FAFAFA] px-4 md:px-8 pb-12">
            <div className="max-w-[1050px] mx-auto flex flex-col md:flex-row gap-[30px]">
              <div className="flex flex-col gap-[19px] w-full md:w-[506px]">
                <div className="relative">
                  {images.length > 0 ? (
                    <img
                      src={images[activeImage].url}
                      alt={product.name}
                      className="w-full h-[350px] md:h-[450px] object-cover"
                    />
                  ) : (
                    <div className="w-full h-[350px] md:h-[450px] bg-[#E8E8E8]" />
                  )}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={() => setActiveImage((activeImage - 1 + images.length) % images.length)}
                        className="absolute left-6 top-1/2 -translate-y-1/2 text-white"
                      >
                        <ChevronLeft size={48} />
                      </button>
                      <button
                        onClick={() => setActiveImage((activeImage + 1) % images.length)}
                        className="absolute right-6 top-1/2 -translate-y-1/2 text-white"
                      >
                        <ChevronRight size={48} />
                      </button>
                    </>
                  )}
                </div>
                {images.length > 1 && (
                  <div className="flex gap-[19px]">
                    {images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveImage(index)}
                        className={index === activeImage ? "" : "opacity-50"}
                      >
                        <img src={image.url} alt="" className="w-[100px] h-[75px] object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-[10px] md:flex-1 md:p-6">
                <h4 className="font-montserrat font-normal text-xl leading-[30px] tracking-[0.2px] text-[#252B42]">{product.name}</h4>
                <div className="flex items-center gap-[10px]">
                  <div className="flex gap-[5px]">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={22}
                        className={index < Math.round(product.rating) ? "fill-[#F3CD03] text-[#F3CD03]" : "text-[#F3CD03]"}
                      />
                    ))}
                  </div>
                  <span className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">
                    {Number(product.rating).toFixed(1)} · {product.sell_count} Sold
                  </span>
                </div>
                <h5 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42] py-[10px]">
                  {formatPrice(product.price)}
                </h5>
                <p className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px]">
                  <span className="text-[#737373]">Availability : </span>
                  <span className={product.stock > 0 ? "text-[#23A6F0]" : "text-[#E74040]"}>
                    {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
                  </span>
                </p>
                <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#858585] pt-[30px] pb-[30px] border-b border-[#BDBDBD]">
                  {product.description}
                </p>
                <div className="flex gap-[10px] pt-[30px]">
                  {colors.map((color) => (
                    <span key={color} className={`w-[30px] h-[30px] rounded-full ${color}`} />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-[10px] pt-[40px]">
                  <button
                    onClick={handleAddToCart}
                    className="bg-[#23A6F0] text-white rounded-[5px] px-5 py-[10px] font-montserrat font-bold text-sm leading-6 tracking-[0.2px] cursor-pointer"
                  >
                    Select Options
                  </button>
                  <button className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E8E8E8] bg-white">
                    <Heart size={18} className="text-[#252B42]" />
                  </button>
                  <button
                    onClick={handleAddToCart}
                    title="Add to cart"
                    className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E8E8E8] bg-white cursor-pointer"
                  >
                    <ShoppingCart size={18} className="text-[#252B42]" />
                  </button>
                  <button className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E8E8E8] bg-white">
                    <Eye size={18} className="text-[#252B42]" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-white px-4 md:px-8 pb-12">
            <div className="max-w-[1050px] mx-auto flex flex-col">
              <div className="flex flex-wrap justify-center gap-x-[30px] gap-y-2 border-b border-[#ECECEC] py-6 font-montserrat font-bold text-sm leading-6 tracking-[0.2px]">
                <button className="text-[#737373] underline">Description</button>
                <button className="text-[#737373]">Additional Information</button>
                <button className="text-[#737373]">Reviews (0)</button>
              </div>
              <div className="flex flex-col md:flex-row gap-[30px] pt-8">
                {images.length > 0 ? (
                  <img src={images[0].url} alt={product.name} className="w-full md:w-[332px] h-[300px] md:h-[392px] object-cover" />
                ) : (
                  <div className="w-full md:w-[332px] h-[300px] md:h-[392px] bg-[#E8E8E8]" />
                )}
                <div className="flex flex-col gap-[25px] md:flex-1">
                  <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">{product.name}</h3>
                  <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373]">{product.description}</p>
                </div>
                <div className="flex flex-col gap-[25px] md:flex-1">
                  <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">Details</h3>
                  <div className="flex flex-col gap-[10px]">
                    {details.map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-center gap-[10px] font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]"
                      >
                        <ChevronRight size={16} />
                        <span>{label}: {value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {bestsellers.length > 0 && (
            <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-12">
              <div className="max-w-[1049px] mx-auto flex flex-col gap-6">
                <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42] pb-6 border-b border-[#ECECEC]">
                  BESTSELLER PRODUCTS
                </h3>
                <div className="w-full flex flex-wrap justify-center md:justify-between gap-x-[30px] gap-y-[30px]">
                  {bestsellers.map((item) => {
                    const itemCategory = categories.find((entry) => entry.id === item.category_id);
                    return (
                      <ProductCard
                        key={item.id}
                        id={String(item.id)}
                        to={productPath(item, categories)}
                        image={item.images && item.images[0] ? item.images[0].url : ""}
                        title={item.name}
                        department={itemCategory ? `${genderLabel(itemCategory.gender)} ${itemCategory.title}` : "Bandage"}
                        oldPrice=""
                        newPrice={formatPrice(item.price)}
                        colors={colors}
                        imageClass="h-[300px]"
                      />
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}