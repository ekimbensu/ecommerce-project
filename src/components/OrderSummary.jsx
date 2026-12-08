import { useSelector } from "react-redux";
import { FREE_SHIPPING_THRESHOLD, calculateSummary, formatPrice } from "../utils/cartHelpers";

export default function OrderSummary() {
  const cart = useSelector((state) => state.shoppingCart.cart);
  const { selectedCount, productsTotal, shipping, discount, grandTotal, missingForFreeShipping } = calculateSummary(cart);

  return (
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
  );
}