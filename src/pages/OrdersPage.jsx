import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronDown, Loader2, PackageOpen } from "lucide-react";
import api from "../api/axiosInstance";
import { fetchAddressList } from "../store/actions/clientActions";
import { formatPrice } from "../utils/cartHelpers";
import { cardBrand, maskCardNumber } from "../utils/cardHelpers";
import { productPath } from "../utils/categoryHelpers";

const toArray = (data) => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.orders)) return data.orders;
  if (data && typeof data === "object") return Object.values(data).filter((item) => item && typeof item === "object");
  return [];
};

const orderTime = (order) => {
  const time = new Date(order.order_date).getTime();
  return Number.isNaN(time) ? 0 : time;
};

const formatDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value || "-";
  return date.toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

const getItems = (order) => (Array.isArray(order.products) ? order.products : []);
const itemProductId = (item) => (item.product_id !== undefined ? item.product_id : item.id);
const itemCount = (order) => getItems(order).reduce((sum, item) => sum + Number(item.count || 0), 0);

export default function OrdersPage() {
  const dispatch = useDispatch();
  const addressList = useSelector((state) => state.client.addressList);
  const categories = useSelector((state) => state.product.categories);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [openIds, setOpenIds] = useState([]);
  const [productsById, setProductsById] = useState({});

  const loadOrders = () => {
    setLoading(true);
    setLoadError(false);
    api
      .get("/order")
      .then((res) => {
        const list = toArray(res.data);
        list.sort((a, b) => orderTime(b) - orderTime(a) || Number(b.id) - Number(a.id));
        setOrders(list);
      })
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
    dispatch(fetchAddressList()).catch(() => {});
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const loadProduct = (productId) => {
    if (productId === undefined || productId === null || productsById[productId] !== undefined) return;
    setProductsById((previous) => ({ ...previous, [productId]: null }));
    api
      .get(`/products/${productId}`)
      .then((res) => setProductsById((previous) => ({ ...previous, [productId]: res.data })))
      .catch(() => setProductsById((previous) => ({ ...previous, [productId]: false })));
  };

  const toggle = (order) => {
    if (openIds.includes(order.id)) {
      setOpenIds(openIds.filter((id) => id !== order.id));
      return;
    }
    setOpenIds([...openIds, order.id]);
    getItems(order).forEach((item) => loadProduct(itemProductId(item)));
  };

  const addressOf = (order) => addressList.find((item) => item.id === order.address_id);

  return (
    <main className="flex flex-col">
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-12">
        <div className="max-w-[1050px] mx-auto flex flex-col gap-6">
          <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">Previous Orders</h3>

          {loading && (
            <div className="flex items-center justify-center min-h-[320px] bg-white border border-[#ECECEC] rounded-[5px]">
              <Loader2 size={48} className="animate-spin text-[#23A6F0]" />
            </div>
          )}

          {!loading && loadError && (
            <div className="flex flex-col items-center justify-center gap-4 min-h-[320px] bg-white border border-[#ECECEC] rounded-[5px]">
              <p className="font-montserrat font-bold text-base text-[#E74040]">Orders could not be loaded.</p>
              <button
                type="button"
                onClick={loadOrders}
                className="h-[46px] px-8 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px]"
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !loadError && orders.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-4 min-h-[320px] bg-white border border-[#ECECEC] rounded-[5px] px-4">
              <PackageOpen size={56} className="text-[#BDBDBD]" />
              <p className="font-montserrat font-bold text-base text-[#737373]">You have no orders yet.</p>
              <Link
                to="/shop"
                className="bg-[#23A6F0] text-white rounded-[5px] px-8 py-3 font-montserrat font-bold text-sm tracking-[0.2px]"
              >
                Start Shopping
              </Link>
            </div>
          )}

          {!loading && !loadError && orders.length > 0 && (
            <div className="overflow-x-auto bg-white border border-[#ECECEC] rounded-[5px]">
              <table className="w-full min-w-[720px] text-left font-montserrat text-sm">
                <thead className="bg-[#F9F9F9] text-[#737373]">
                  <tr>
                    <th className="w-12 px-4 py-4" />
                    <th className="px-4 py-4 font-bold">Order No</th>
                    <th className="px-4 py-4 font-bold">Date</th>
                    <th className="px-4 py-4 font-bold">Items</th>
                    <th className="px-4 py-4 font-bold">Payment</th>
                    <th className="px-4 py-4 font-bold text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const isOpen = openIds.includes(order.id);
                    const address = addressOf(order);

                    return (
                      <Fragment key={order.id}>
                        <tr
                          onClick={() => toggle(order)}
                          className={`cursor-pointer border-t border-[#ECECEC] hover:bg-[#F0F9FF] ${isOpen ? "bg-[#F0F9FF]" : ""}`}
                        >
                          <td className="px-4 py-4">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              aria-label={isOpen ? "Hide order details" : "Show order details"}
                              className="text-[#23A6F0]"
                            >
                              <ChevronDown size={20} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                            </button>
                          </td>
                          <td className="px-4 py-4 font-bold text-[#252B42]">#{order.id}</td>
                          <td className="px-4 py-4 text-[#737373]">{formatDate(order.order_date)}</td>
                          <td className="px-4 py-4 text-[#737373]">{itemCount(order)}</td>
                          <td className="px-4 py-4 text-[#737373]">
                            {order.card_no ? `${cardBrand(order.card_no)} ${maskCardNumber(order.card_no)}` : "-"}
                          </td>
                          <td className="px-4 py-4 text-right font-bold text-[#23856D]">{formatPrice(order.price)}</td>
                        </tr>

                        {isOpen && (
                          <tr className="bg-[#FAFAFA]">
                            <td colSpan={6} className="px-4 md:px-8 py-6">
                              <div className="flex flex-col gap-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div className="flex flex-col gap-1">
                                    <h5 className="font-bold text-sm text-[#252B42]">Delivery Address</h5>
                                    {address ? (
                                      <div className="text-[#737373] leading-5">
                                        <p className="font-bold text-[#252B42]">{address.title}</p>
                                        <p>{address.name} {address.surname} - {address.phone}</p>
                                        <p>{address.neighborhood}, {address.address}</p>
                                        <p>{address.district} / {address.city}</p>
                                      </div>
                                    ) : (
                                      <p className="text-[#737373]">Address #{order.address_id}</p>
                                    )}
                                  </div>
                                  <div className="flex flex-col gap-1">
                                    <h5 className="font-bold text-sm text-[#252B42]">Payment</h5>
                                    <div className="text-[#737373] leading-5">
                                      <p>{order.card_name || "-"}</p>
                                      <p>{order.card_no ? maskCardNumber(order.card_no) : "-"}</p>
                                    </div>
                                  </div>
                                </div>

                                <div className="flex flex-col gap-3">
                                  <h5 className="font-bold text-sm text-[#252B42]">Products</h5>
                                  {getItems(order).length === 0 && <p className="text-[#737373]">No product details available.</p>}
                                  {getItems(order).map((item, index) => {
                                    const productId = itemProductId(item);
                                    const product = productsById[productId];
                                    const loaded = product && typeof product === "object";
                                    const image = loaded && product.images && product.images[0] ? product.images[0].url : "";
                                    const name = loaded ? product.name : item.detail || `Product #${productId}`;
                                    const count = Number(item.count || 0);

                                    return (
                                      <div
                                        key={`${productId}-${index}`}
                                        className="flex flex-wrap items-center gap-4 bg-white border border-[#ECECEC] rounded-[5px] p-3"
                                      >
                                        {image ? (
                                          <img src={image} alt={name} className="w-[56px] h-[72px] object-cover rounded-[5px] border border-[#ECECEC]" />
                                        ) : (
                                          <div className="w-[56px] h-[72px] rounded-[5px] bg-[#E8E8E8]" />
                                        )}
                                        <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
                                          {loaded ? (
                                            <Link to={productPath(product, categories)} className="font-bold text-[#252B42] hover:text-[#23A6F0]">
                                              {name}
                                            </Link>
                                          ) : (
                                            <span className="font-bold text-[#252B42]">{name}</span>
                                          )}
                                          {item.detail && loaded && item.detail !== name && (
                                            <span className="text-xs text-[#737373]">{item.detail}</span>
                                          )}
                                          {product === null && <span className="text-xs text-[#737373]">Loading product...</span>}
                                        </div>
                                        <span className="text-[#737373]">Qty: {count}</span>
                                        <span className="text-[#737373] min-w-[80px] text-right">
                                          {loaded ? `${formatPrice(product.price)} each` : ""}
                                        </span>
                                        <span className="font-bold text-[#23856D] min-w-[90px] text-right">
                                          {loaded ? formatPrice(product.price * count) : ""}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>

                                <div className="flex items-center justify-end gap-4 pt-4 border-t border-[#ECECEC]">
                                  <span className="font-bold text-[#252B42]">Order Total</span>
                                  <span className="font-bold text-xl text-[#23856D]">{formatPrice(order.price)}</span>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}