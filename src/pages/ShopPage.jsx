import { useEffect, useRef, useState } from "react";
import { Link, useHistory, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronRight, LayoutGrid, List, Loader2 } from "lucide-react";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import { categoryPath, genderLabel, productPath, topCategories } from "../utils/categoryHelpers";
import { fetchProducts, fetchStates, setFilter, setOffset, setSort } from "../store/actions/productActions";

const colors = ["bg-[#23A6F0]", "bg-[#23856D]", "bg-[#E77C40]", "bg-[#252B42]"];

const sortOptions = [
  { value: "price:asc", label: "Price: Low to High" },
  { value: "price:desc", label: "Price: High to Low" },
  { value: "rating:asc", label: "Rating: Low to High" },
  { value: "rating:desc", label: "Rating: High to Low" },
];

export default function ShopPage() {
  const dispatch = useDispatch();
  const history = useHistory();
  const { categoryId } = useParams();
  const { categories, productList, total, fetchState, sort, filter, limit, offset } = useSelector((state) => state.product);
  const [sortValue, setSortValue] = useState(sort);
  const [filterText, setFilterText] = useState(filter);
  const previousCategory = useRef(categoryId);
  const listTop = useRef(null);

  useEffect(() => {
    if (history.action !== "POP") dispatch(setOffset(0));
  }, []);

  useEffect(() => {
    if (previousCategory.current !== categoryId) {
      previousCategory.current = categoryId;
      if (offset !== 0) {
        dispatch(setOffset(0));
        return;
      }
    }
    dispatch(fetchProducts(categoryId));
  }, [dispatch, categoryId, sort, filter, offset]);

  const applyFilters = (event) => {
    event.preventDefault();
    dispatch(setSort(sortValue));
    dispatch(setFilter(filterText.trim()));
    dispatch(setOffset(0));
  };

  const goToPage = (page) => {
    dispatch(setOffset((page - 1) * limit));
    if (listTop.current) listTop.current.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const category = categoryId ? categories.find((item) => String(item.id) === categoryId) : null;
  const top = topCategories(categories);
  const isLoading = fetchState === fetchStates.NOT_FETCHED || fetchState === fetchStates.FETCHING;
  const isFailed = fetchState === fetchStates.FAILED;
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  const departmentOf = (product) => {
    const item = categories.find((entry) => entry.id === product.category_id);
    return item ? `${genderLabel(item.gender)} ${item.title}` : "Bandage";
  };

  const resultText = () => {
    if (isLoading) return "Loading products...";
    if (total === 0) return "No results";
    return `Showing ${offset + 1}-${offset + productList.length} of ${total} results`;
  };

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
                  <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center gap-[10px] text-white font-montserrat">
                    <h5 className="font-bold text-base leading-6 tracking-[0.1px]">{item.title}</h5>
                    <p className="text-sm leading-6 tracking-[0.2px]">{genderLabel(item.gender)} · {item.rating}</p>
                  </div>
                </Link>
              ))}
        </div>
      </section>

      <section ref={listTop} className="w-full bg-white px-4 md:px-8 py-6">
        <div className="max-w-[1050px] mx-auto flex flex-col md:flex-row items-center md:justify-between gap-6">
          <p className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">{resultText()}</p>
          <div className="flex items-center gap-[15px]">
            <span className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">Views:</span>
            <button className="flex items-center justify-center w-[46px] h-[46px] border border-[#ECECEC] rounded-[5px]">
              <LayoutGrid size={16} className="text-[#252B42]" />
            </button>
            <button className="flex items-center justify-center w-[46px] h-[46px] border border-[#ECECEC] rounded-[5px]">
              <List size={16} className="text-[#737373]" />
            </button>
          </div>
          <form onSubmit={applyFilters} className="flex flex-col sm:flex-row items-center gap-[15px]">
            <input
              type="text"
              value={filterText}
              onChange={(event) => setFilterText(event.target.value)}
              placeholder="Search products"
              className="h-[50px] w-[180px] bg-[#F9F9F9] border border-[#DDDDDD] rounded-[5px] px-[18px] font-montserrat text-sm text-[#252B42]"
            />
            <select
              value={sortValue}
              onChange={(event) => setSortValue(event.target.value)}
              className="h-[50px] w-[190px] bg-[#F9F9F9] border border-[#DDDDDD] rounded-[5px] px-[18px] font-montserrat text-sm text-[#737373]"
            >
              <option value="">Sort by</option>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
            <button
              type="submit"
              className="h-[50px] bg-[#23A6F0] text-white rounded-[5px] px-5 font-montserrat font-bold text-sm tracking-[0.2px]"
            >
              Filter
            </button>
          </form>
        </div>
      </section>

      <section className="w-full bg-white px-4 md:px-8 py-12">
        <div className="max-w-[1049px] mx-auto flex flex-col items-center gap-12">
          {isLoading && (
            <div className="flex items-center justify-center w-full min-h-[400px]">
              <Loader2 size={56} className="animate-spin text-[#23A6F0]" />
            </div>
          )}

          {isFailed && (
            <div className="flex flex-col items-center justify-center gap-4 w-full min-h-[400px]">
              <p className="font-montserrat font-bold text-base text-[#E74040]">Products could not be loaded.</p>
              <button
                onClick={() => dispatch(fetchProducts(categoryId))}
                className="h-[50px] bg-[#23A6F0] text-white rounded-[5px] px-8 font-montserrat font-bold text-sm tracking-[0.2px]"
              >
                Try again
              </button>
            </div>
          )}

          {!isLoading && !isFailed && productList.length === 0 && (
            <p className="font-montserrat font-bold text-base text-[#737373] min-h-[200px]">No products found.</p>
          )}

          {!isLoading && !isFailed && productList.length > 0 && (
            <>
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 justify-items-center gap-x-[30px] gap-y-12">
                {productList.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={String(product.id)}
                    to={productPath(product, categories)}
                    image={product.images && product.images[0] ? product.images[0].url : ""}
                    title={product.name}
                    department={departmentOf(product)}
                    oldPrice=""
                    newPrice={`$${Number(product.price).toFixed(2)}`}
                    colors={colors}
                    imageClass="h-[300px]"
                  />
                ))}
              </div>

              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
            </>
          )}
        </div>
      </section>
    </main>
  );
}