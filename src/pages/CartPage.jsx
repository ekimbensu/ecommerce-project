import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  decreaseCount,
  increaseCount,
  removeFromCart,
  toggleAllChecked,
  toggleChecked,
} from "../store/actions/shoppingCartActions";
import { genderLabel, productPath } from "../utils/categoryHelpers";

const SHIPPING_FEE = 29.99;
const FREE_SHIPPING_THRESHOLD = 150;

const formatPrice = (value) =>
  `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const round = (value) => Math.round(value * 100) / 100;

const rowGrid = "md:grid md:grid-cols-[32px_1fr_140px_120px_40px] md:items-center md:gap-4";

export default function CartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.shoppingCart.cart);
  const categories = useSelector((state) => state.product.categories);

  const itemCount = cart.reduce((sum, item) => sum + item.count, 0);
  const selected = cart.filter((item) => item.checked);
  const selectedCount = selected.reduce((sum, item) => sum + item.count, 0);
  const productsTotal = round(selected.reduce((sum, item) => sum + item.count * item.product.price, 0));
  const shipping = selectedCount > 0 ? SHIPPING_FEE : 0;
  const discount = selectedCount > 0 && productsTotal >= FREE_SHIPPING_THRESHOLD ? shipping : 0;
  const grandTotal = round(productsTotal + shipping - discount);
  const missingForFreeShipping = round(FREE_SHIPPING_THRESHOLD - productsTotal);
  const allChecked = cart.length > 0 && cart.every((item) => item.checked);

  const departmentOf = (product) => {
    const category = categories.find((entry) => entry.id === product.category_id);
    return category ? `${genderLabel(category.gender)} ${category.title}` : "";
  };

  const createOrderButton = (
    <button
      type="button"
      disabled={selectedCount === 0}
      className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-base tracking-[0.2px] disabled:opacity-50 disabled:cursor-not-allowed"
    >
      Create Order
      <ChevronRight size={20} />
    </button>
  );

  return (
    <main className="flex flex-col">
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-12">
        <div className="max-w-[1050px] mx-auto flex flex-col gap-6">
          <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">
            Shopping Cart ({itemCount} {itemCount === 1 ? "Item" : "Items"})
          </h3>

          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 bg-white border border-[#ECECEC] rounded-[5px] min-h-[320px] px-4">
              <ShoppingBag size={56} className="text-[#BDBDBD]" />
              <p className="font-montserrat font-bold text-base text-[#737373]">Your cart is empty.</p>
              <Link
                to="/shop"
                className="bg-[#23A6F0] text-white rounded-[5px] px-8 py-3 font-montserrat font-bold text-sm tracking-[0.2px]"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row items-start gap-6">
              <div className="w-full lg:flex-1 min-w-0 bg-white border border-[#ECECEC] rounded-[5px]">
                <div className={`hidden ${rowGrid} px-6 py-4 bg-[#F9F9F9] border-b border-[#ECECEC] rounded-t-[5px] font-montserrat font-bold text-sm tracking-[0.2px] text-[#737373]`}>
                  <input
                    type="checkbox"
                    checked={allChecked}
                    onChange={(event) => dispatch(toggleAllChecked(event.target.checked))}
                    aria-label="Select all"
                    className="w-5 h-5 accent-[#23A6F0] cursor-pointer"
                  />
                  <span>Product</span>
                  <span className="text-center">Quantity</span>
                  <span className="text-right">Price</span>
                  <span />
                </div>

                {cart.map((item) => {
                  const { product } = item;
                  const limit = product.stock > 0 ? product.stock : Infinity;
                  const image = product.images && product.images[0] ? product.images[0].url : "";

                  return (
                    <div
                      key={product.id}
                      className={`flex flex-col gap-4 ${rowGrid} px-4 md:px-6 py-5 border-b border-[#ECECEC] ${
                        item.checked ? "" : "opacity-60"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => dispatch(toggleChecked(product.id))}
                        aria-label={`Select ${product.name}`}
                        className="w-5 h-5 accent-[#23A6F0] cursor-pointer"
                      />

                      <Link to={productPath(product, categories)} className="flex items-center gap-4 min-w-0">
                        <img src={image} alt={product.name} className="w-[80px] h-[100px] object-cover rounded-[5px] border border-[#ECECEC] shrink-0" />
                        <div className="flex flex-col gap-1 min-w-0">
                          <p className="font-montserrat font-bold text-sm leading-5 text-[#252B42] line-clamp-2">{product.name}</p>
                          <p className="font-montserrat text-xs leading-5 text-[#737373]">{departmentOf(product)}</p>
                          <p className="font-montserrat text-xs leading-5 text-[#737373]">{formatPrice(product.price)} each</p>
                        </div>
                      </Link>

                      <div className="flex items-center justify-start md:justify-center">
                        <div className="flex items-center border border-[#E8E8E8] rounded-[5px] overflow-hidden">
                          <button
                            onClick={() => dispatch(decreaseCount(product.id))}
                            disabled={item.count <= 1}
                            aria-label="Decrease quantity"
                            className="w-9 h-9 flex items-center justify-center text-[#23A6F0] bg-[#F9F9F9] disabled:text-[#BDBDBD] disabled:cursor-not-allowed"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-10 text-center font-montserrat font-bold text-sm text-[#252B42]">{item.count}</span>
                          <button
                            onClick={() => dispatch(increaseCount(product.id))}
                            disabled={item.count >= limit}
                            aria-label="Increase quantity"
                            className="w-9 h-9 flex items-center justify-center text-[#23A6F0] bg-[#F9F9F9] disabled:text-[#BDBDBD] disabled:cursor-not-allowed"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>

                      <p className="font-montserrat font-bold text-base text-[#23856D] md:text-right">
                        {formatPrice(product.price * item.count)}
                      </p>

                      <button
                        onClick={() => dispatch(removeFromCart(product.id))}
                        aria-label={`Remove ${product.name}`}
                        className="flex items-center justify-center w-9 h-9 text-[#737373] hover:text-[#E74040] w-fit"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  );
                })}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 md:px-6 py-5 bg-[#F9F9F9] rounded-b-[5px]">
                  <span className="font-montserrat font-bold text-sm text-[#737373]">
                    {selectedCount} {selectedCount === 1 ? "item" : "items"} selected
                  </span>
                  <span className="font-montserrat font-bold text-xl text-[#252B42]">
                    Products Total: <span className="text-[#23856D]">{formatPrice(productsTotal)}</span>
                  </span>
                </div>
              </div>

              <aside className="w-full lg:w-[320px] shrink-0 flex flex-col gap-4 lg:sticky lg:top-6">
                {createOrderButton}

                <div className="bg-white border border-[#ECECEC] rounded-[5px] p-6 flex flex-col gap-4">
                  <h4 className="font-montserrat font-bold text-xl leading-8 text-[#252B42]">Order Summary</h4>

                  <div className="flex flex-col gap-3 font-montserrat text-sm leading-5 text-[#737373]">
                    <div className="flex items-center justify-between gap-4">
                      <span>Products Total</span>
                      <span className="font-bold text-[#252B42]">{formatPrice(productsTotal)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Shipping</span>
                      <span className="font-bold text-[#252B42]">{formatPrice(shipping)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex items-center justify-between gap-4">
                        <span>Free shipping over {formatPrice(FREE_SHIPPING_THRESHOLD)} (paid by seller)</span>
                        <span className="font-bold text-[#23856D] whitespace-nowrap">-{formatPrice(discount)}</span>
                      </div>
                    )}
                  </div>

                  {selectedCount > 0 && productsTotal < FREE_SHIPPING_THRESHOLD && (
                    <p className="font-montserrat text-xs leading-5 text-[#23A6F0]">
                      Add {formatPrice(missingForFreeShipping)} more to get free shipping.
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#ECECEC]">
                    <span className="font-montserrat font-bold text-base text-[#252B42]">Grand Total</span>
                    <span className="font-montserrat font-bold text-xl text-[#23856D]">{formatPrice(grandTotal)}</span>
                  </div>
                </div>

                {createOrderButton}
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}