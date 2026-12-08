import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

const formatPrice = (value) =>
  `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function CartDropdown() {
  const cart = useSelector((state) => state.shoppingCart.cart);
  const [open, setOpen] = useState(false);

  const itemCount = cart.reduce((sum, item) => sum + item.count, 0);
  const total = cart.reduce((sum, item) => sum + item.count * item.product.price, 0);

  return (
    <div className="relative group">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1 text-[#23A6F0]">
        <ShoppingCart size={18} />
        <span className="font-montserrat text-sm">{itemCount}</span>
      </button>

      <div
        className={`${open ? "block" : "hidden"} md:hidden md:group-hover:block absolute right-0 top-full z-50 pt-4 w-[310px] sm:w-[360px]`}
      >
        <div className="bg-white border border-[#ECECEC] rounded-[5px] shadow-xl">
          <h6 className="px-4 py-4 font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#252B42] border-b border-[#ECECEC]">
            Shopping Cart ({itemCount} {itemCount === 1 ? "Item" : "Items"})
          </h6>

          {cart.length === 0 ? (
            <p className="px-4 py-8 text-center font-montserrat text-sm text-[#737373]">Your cart is empty.</p>
          ) : (
            <div className="max-h-[340px] overflow-y-auto">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-4 p-4 border-b border-[#ECECEC]">
                  <img
                    src={item.product.images && item.product.images[0] ? item.product.images[0].url : ""}
                    alt={item.product.name}
                    className="w-[70px] h-[90px] object-cover rounded-[5px] shrink-0"
                  />
                  <div className="flex flex-col gap-1 min-w-0">
                    <p className="font-montserrat font-bold text-sm leading-5 text-[#252B42] line-clamp-2">{item.product.name}</p>
                    <p className="font-montserrat text-xs leading-5 text-[#737373]">Qty: {item.count}</p>
                    <p className="font-montserrat font-bold text-sm leading-5 text-[#23856D]">
                      {formatPrice(item.product.price * item.count)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {cart.length > 0 && (
            <div className="flex items-center justify-between px-4 py-3 font-montserrat font-bold text-sm text-[#252B42]">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          )}

          <div className="flex gap-3 p-4">
            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="flex-1 text-center py-3 border border-[#23A6F0] text-[#23A6F0] rounded-[5px] font-montserrat font-bold text-sm"
            >
              Go to Cart
            </Link>
            <Link
              to="/order"
              onClick={() => setOpen(false)}
              className="flex-1 text-center py-3 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-sm"
            >
              Complete Order
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}