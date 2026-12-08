import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Check, ChevronRight, Loader2, Plus, Trash2 } from "lucide-react";
import OrderSummary from "../components/OrderSummary";
import PaymentStep from "../components/PaymentStep";
import { addAddress, deleteAddress, fetchAddressList, updateAddress } from "../store/actions/clientActions";
import { createOrder, setAddress } from "../store/actions/shoppingCartActions";
import { cities, findCity } from "../utils/cities";
import { calculateSummary, formatPrice } from "../utils/cartHelpers";
import { digitsOnly } from "../utils/cardHelpers";
import { buildOrderPayload } from "../utils/orderHelpers";

const inputClass = "w-full h-[48px] bg-[#F9F9F9] border border-[#DDDDDD] rounded-[5px] px-[16px] font-montserrat text-sm text-[#252B42]";
const labelClass = "font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#252B42]";
const errorClass = "font-montserrat text-xs leading-4 text-[#E74040]";

function AddressForm({ address, onCancel, onSaved }) {
  const dispatch = useDispatch();
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(address);
  const cityOptions = address && address.city && !findCity(address.city) ? [address.city, ...cities] : cities;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: address ? address.title : "",
      name: address ? address.name : "",
      surname: address ? address.surname : "",
      phone: address ? address.phone : "",
      city: address ? findCity(address.city) || address.city : "",
      district: address ? address.district : "",
      neighborhood: address ? address.neighborhood : "",
      address: address ? address.address : "",
    },
  });

  const onSubmit = async (data) => {
    setSaving(true);
    const payload = {
      title: data.title.trim(),
      name: data.name.trim(),
      surname: data.surname.trim(),
      phone: data.phone.replace(/\s/g, ""),
      city: data.city,
      district: data.district.trim(),
      neighborhood: data.neighborhood.trim(),
      address: data.address.trim(),
    };

    try {
      if (isEdit) {
        await dispatch(updateAddress({ ...payload, id: address.id }));
        toast.success("Address updated");
        onSaved({ ...payload, id: address.id });
      } else {
        const created = await dispatch(addAddress(payload));
        toast.success("Address added");
        onSaved(created);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Address could not be saved");
      setSaving(false);
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="md:col-span-2 flex flex-col gap-4 bg-white border border-[#23A6F0] rounded-[5px] p-5"
    >
      <h5 className="font-montserrat font-bold text-base text-[#252B42]">{isEdit ? "Edit Address" : "New Address"}</h5>

      <div className="flex flex-col gap-[6px]">
        <label className={labelClass} htmlFor="title">Address Title</label>
        <input id="title" type="text" placeholder="Home, Office..." className={inputClass} {...register("title", { required: "Address title is required" })} />
        {errors.title && <p className={errorClass}>{errors.title.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-[6px]">
          <label className={labelClass} htmlFor="name">Name</label>
          <input id="name" type="text" className={inputClass} {...register("name", { required: "Name is required" })} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div className="flex flex-col gap-[6px]">
          <label className={labelClass} htmlFor="surname">Surname</label>
          <input id="surname" type="text" className={inputClass} {...register("surname", { required: "Surname is required" })} />
          {errors.surname && <p className={errorClass}>{errors.surname.message}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-[6px]">
        <label className={labelClass} htmlFor="phone">Phone</label>
        <input
          id="phone"
          type="tel"
          placeholder="05XX XXX XX XX"
          className={inputClass}
          {...register("phone", {
            required: "Phone is required",
            pattern: {
              value: /^(\+90|0)?\s?5\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/,
              message: "Enter a valid Türkiye phone number",
            },
          })}
        />
        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-[6px]">
          <label className={labelClass} htmlFor="city">City (İl)</label>
          <select id="city" className={inputClass} {...register("city", { required: "City is required" })}>
            <option value="">Select city</option>
            {cityOptions.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          {errors.city && <p className={errorClass}>{errors.city.message}</p>}
        </div>
        <div className="flex flex-col gap-[6px]">
          <label className={labelClass} htmlFor="district">District (İlçe)</label>
          <input id="district" type="text" className={inputClass} {...register("district", { required: "District is required" })} />
          {errors.district && <p className={errorClass}>{errors.district.message}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-[6px]">
        <label className={labelClass} htmlFor="neighborhood">Neighborhood (Mahalle)</label>
        <input id="neighborhood" type="text" className={inputClass} {...register("neighborhood", { required: "Neighborhood is required" })} />
        {errors.neighborhood && <p className={errorClass}>{errors.neighborhood.message}</p>}
      </div>

      <div className="flex flex-col gap-[6px]">
        <label className={labelClass} htmlFor="address">Address</label>
        <textarea
          id="address"
          rows={3}
          placeholder="Street, building and door numbers"
          className="w-full bg-[#F9F9F9] border border-[#DDDDDD] rounded-[5px] px-[16px] py-3 font-montserrat text-sm text-[#252B42]"
          {...register("address", { required: "Address is required" })}
        />
        {errors.address && <p className={errorClass}>{errors.address.message}</p>}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="flex items-center justify-center gap-2 h-[46px] px-8 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {saving && <Loader2 size={18} className="animate-spin" />}
          {isEdit ? "Update" : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="h-[46px] px-8 border border-[#BDBDBD] text-[#737373] rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function AddressCard({ address, groupName, selected, onSelect, onEdit, onDelete }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer font-montserrat font-bold text-sm text-[#252B42]">
          <input type="radio" name={groupName} checked={selected} onChange={onSelect} className="w-4 h-4 accent-[#23A6F0]" />
          {address.title}
        </label>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onEdit} className="font-montserrat text-xs underline text-[#737373]">Edit</button>
          <button type="button" onClick={onDelete} aria-label="Delete address" className="text-[#737373] hover:text-[#E74040]">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div
        onClick={onSelect}
        className={`cursor-pointer flex flex-col gap-2 rounded-[5px] border p-4 font-montserrat text-sm leading-5 ${
          selected ? "border-[#23A6F0] bg-[#F0F9FF]" : "border-[#ECECEC] bg-[#F9F9F9]"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-bold text-[#252B42]">{address.name} {address.surname}</span>
          <span className="text-[#737373]">{address.phone}</span>
        </div>
        <p className="text-[#737373]">{address.neighborhood}</p>
        <p className="text-[#737373]">{address.address}</p>
        <p className="font-bold text-[#252B42]">{address.district} / {address.city}</p>
      </div>
    </div>
  );
}

export default function OrderPage() {
  const dispatch = useDispatch();
  const addressList = useSelector((state) => state.client.addressList);
  const savedAddress = useSelector((state) => state.shoppingCart.address);
  const payment = useSelector((state) => state.shoppingCart.payment);
  const cart = useSelector((state) => state.shoppingCart.cart);
  const { selectedCount } = calculateSummary(cart);

  const [step, setStep] = useState(1);
  const [accepted, setAccepted] = useState(false);
  const [cvv, setCvv] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [formMode, setFormMode] = useState(null);
  const [shippingId, setShippingId] = useState(savedAddress && savedAddress.shipping ? savedAddress.shipping.id : null);
  const [receiptId, setReceiptId] = useState(savedAddress && savedAddress.receipt ? savedAddress.receipt.id : null);
  const [sameAsShipping, setSameAsShipping] = useState(
    savedAddress && savedAddress.shipping && savedAddress.receipt ? savedAddress.shipping.id === savedAddress.receipt.id : true
  );

  const loadAddresses = () => {
    setLoading(true);
    setLoadError(false);
    dispatch(fetchAddressList())
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  useEffect(() => {
    if (addressList.length === 0) {
      setShippingId(null);
      setReceiptId(null);
      return;
    }
    if (!addressList.some((item) => item.id === shippingId)) setShippingId(addressList[0].id);
    if (!addressList.some((item) => item.id === receiptId)) setReceiptId(addressList[0].id);
  }, [addressList]);

  const paymentCardId = payment && payment.card ? payment.card.id : null;

  useEffect(() => {
    setCvv("");
  }, [paymentCardId]);

  const handleSaved = (address) => {
    setFormMode(null);
    if (address && address.id) {
      setShippingId(address.id);
      if (sameAsShipping) setReceiptId(address.id);
    }
  };

  const handleDelete = async (address) => {
    if (!window.confirm(`Delete "${address.title}"?`)) return;
    try {
      await dispatch(deleteAddress(address.id));
      toast.success("Address deleted");
      if (formMode && formMode.address && formMode.address.id === address.id) setFormMode(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Address could not be deleted");
    }
  };

  const selectedShipping = addressList.find((item) => item.id === shippingId);
  const selectedReceipt = sameAsShipping ? selectedShipping : addressList.find((item) => item.id === receiptId);

  const saveAndContinue = () => {
    if (!selectedShipping) {
      toast.error("Please select a delivery address");
      return;
    }
    if (!selectedReceipt) {
      toast.error("Please select an invoice address");
      return;
    }
    dispatch(setAddress({ shipping: selectedShipping, receipt: selectedReceipt }));
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cvvValid = /^\d{3,4}$/.test(cvv);
  const payReady =
    accepted &&
    cvvValid &&
    selectedCount > 0 &&
    !submitting &&
    Boolean(payment && payment.card && payment.installment) &&
    Boolean(savedAddress && savedAddress.shipping);

  const handlePay = async () => {
    if (!payReady) return;
    setSubmitting(true);

    const summary = calculateSummary(cart);
    const payload = buildOrderPayload({
      address: savedAddress.shipping,
      card: payment.card,
      cvv,
      cart,
      price: summary.grandTotal,
    });

    try {
      const data = await dispatch(createOrder(payload));
      setCompletedOrder({
        orderId: data && (data.id || (data[0] && data[0].id) || (data.order && data.order.id)) || null,
        itemCount: summary.selectedCount,
        total: summary.grandTotal,
        addressTitle: savedAddress.shipping.title,
        city: `${savedAddress.shipping.district} / ${savedAddress.shipping.city}`,
      });
      setCvv("");
      setAccepted(false);
      toast.success("Your order has been created!");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Order could not be created. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (completedOrder) {
    return (
      <main className="flex flex-col">
        <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-16">
          <div className="max-w-[640px] mx-auto bg-white border border-[#ECECEC] rounded-[5px] p-8 md:p-12 flex flex-col items-center gap-6 text-center">
            <div className="flex items-center justify-center w-[72px] h-[72px] rounded-full bg-[#23856D]">
              <Check size={40} className="text-white" />
            </div>
            <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42]">Congratulations!</h2>
            <p className="font-montserrat text-base leading-7 text-[#737373]">
              Your order has been placed successfully. Thank you for shopping with Bandage.
            </p>

            <div className="w-full flex flex-col gap-3 bg-[#F9F9F9] border border-[#ECECEC] rounded-[5px] p-5 font-montserrat text-sm text-[#737373]">
              {completedOrder.orderId && (
                <div className="flex items-center justify-between gap-4">
                  <span>Order No</span>
                  <span className="font-bold text-[#252B42]">#{completedOrder.orderId}</span>
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                <span>Items</span>
                <span className="font-bold text-[#252B42]">{completedOrder.itemCount}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Delivery</span>
                <span className="font-bold text-[#252B42]">{completedOrder.addressTitle}, {completedOrder.city}</span>
              </div>
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#ECECEC]">
                <span className="font-bold text-[#252B42]">Total</span>
                <span className="font-bold text-xl text-[#23856D]">{formatPrice(completedOrder.total)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/shop"
                className="h-[50px] flex items-center px-8 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px]"
              >
                Continue Shopping
              </Link>
              <Link
                to="/"
                className="h-[50px] flex items-center px-8 border border-[#23A6F0] text-[#23A6F0] rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px]"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const continueButton = (
    <button
      type="button"
      onClick={saveAndContinue}
      className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-base tracking-[0.2px]"
    >
      Save and Continue
      <ChevronRight size={20} />
    </button>
  );

  const payButton = (
    <button
      type="button"
      disabled={!payReady}
      onClick={handlePay}
      className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-base tracking-[0.2px] disabled:bg-[#9CA3AF] disabled:cursor-not-allowed"
    >
      {submitting ? <Loader2 size={20} className="animate-spin" /> : null}
      {submitting ? "Processing" : "Pay"}
      {!submitting && <ChevronRight size={20} />}
    </button>
  );

  const renderList = (groupName, currentId, onSelect) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {formMode && !formMode.address ? (
        <AddressForm onCancel={() => setFormMode(null)} onSaved={handleSaved} />
      ) : (
        <button
          type="button"
          onClick={() => setFormMode({ address: null })}
          className="flex flex-col items-center justify-center gap-2 min-h-[130px] border border-dashed border-[#BDBDBD] bg-[#F9F9F9] rounded-[5px] font-montserrat font-bold text-sm text-[#252B42]"
        >
          <Plus size={28} className="text-[#23A6F0]" />
          Add New Address
        </button>
      )}

      {addressList.map((item) =>
        formMode && formMode.address && formMode.address.id === item.id ? (
          <AddressForm key={item.id} address={item} onCancel={() => setFormMode(null)} onSaved={handleSaved} />
        ) : (
          <AddressCard
            key={item.id}
            address={item}
            groupName={groupName}
            selected={currentId === item.id}
            onSelect={() => onSelect(item.id)}
            onEdit={() => setFormMode({ address: item })}
            onDelete={() => handleDelete(item)}
          />
        )
      )}
    </div>
  );

  return (
    <main className="flex flex-col">
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-12">
        <div className="max-w-[1100px] mx-auto flex flex-col lg:flex-row items-start gap-6">
          <div className="w-full lg:flex-1 min-w-0 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-[#ECECEC] rounded-[5px] overflow-hidden">
              <div
                onClick={() => setStep(1)}
                className={`cursor-pointer px-6 py-5 border-b-4 ${step === 1 ? "border-[#23A6F0] bg-white" : "border-[#E8E8E8] bg-[#F9F9F9]"}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`font-montserrat font-bold text-xl ${step === 1 ? "text-[#23A6F0]" : "text-[#737373]"}`}>
                    1 Address Information
                  </span>
                  {step === 2 && (
                    <button type="button" className="font-montserrat text-sm underline text-[#737373]">Change</button>
                  )}
                </div>
                {savedAddress && savedAddress.shipping ? (
                  <div className="flex flex-col gap-1 font-montserrat text-sm text-[#737373]">
                    <span className="font-bold text-[#252B42]">{savedAddress.shipping.title}</span>
                    {step === 2 && (
                      <span className="line-clamp-2">
                        {savedAddress.shipping.neighborhood}, {savedAddress.shipping.address} - {savedAddress.shipping.district}/{savedAddress.shipping.city}
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="block font-montserrat text-sm text-[#737373]">Select your delivery address</span>
                )}
              </div>
              <div
                onClick={() => {
                  if (savedAddress && savedAddress.shipping) setStep(2);
                }}
                className={`px-6 py-5 border-b-4 ${savedAddress && savedAddress.shipping ? "cursor-pointer" : "cursor-not-allowed"} ${
                  step === 2 ? "border-[#23A6F0] bg-white" : "border-[#E8E8E8] bg-[#F9F9F9]"
                }`}
              >
                <span className={`block font-montserrat font-bold text-xl ${step === 2 ? "text-[#23A6F0]" : "text-[#737373]"}`}>
                  2 Payment Options
                </span>
                <span className="block font-montserrat text-sm text-[#737373]">Pay securely with your bank or credit card</span>
              </div>
            </div>

            {selectedCount === 0 && (
              <div className="flex flex-wrap items-center gap-3 bg-[#FFF8E5] border border-[#F3CD03] rounded-[5px] px-5 py-4 font-montserrat text-sm text-[#252B42]">
                You have no products selected for this order.
                <Link to="/cart" className="font-bold text-[#23A6F0] underline">Go to Cart</Link>
              </div>
            )}

            {step === 1 && (
              <div className="bg-white border border-[#ECECEC] rounded-[5px] p-6 flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="font-montserrat font-bold text-xl text-[#252B42]">Delivery Address</h4>
                  <label className="flex items-center gap-2 cursor-pointer font-montserrat text-sm text-[#737373]">
                    <input
                      type="checkbox"
                      checked={sameAsShipping}
                      onChange={(event) => setSameAsShipping(event.target.checked)}
                      className="w-4 h-4 accent-[#23A6F0]"
                    />
                    Send invoice to the same address
                  </label>
                </div>

                {loading && (
                  <div className="flex items-center justify-center min-h-[200px]">
                    <Loader2 size={48} className="animate-spin text-[#23A6F0]" />
                  </div>
                )}

                {!loading && loadError && (
                  <div className="flex flex-col items-center justify-center gap-4 min-h-[200px]">
                    <p className="font-montserrat font-bold text-base text-[#E74040]">Addresses could not be loaded.</p>
                    <button
                      type="button"
                      onClick={loadAddresses}
                      className="h-[46px] px-8 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px]"
                    >
                      Try again
                    </button>
                  </div>
                )}

                {!loading && !loadError && renderList("shipping-address", shippingId, (id) => {
                  setShippingId(id);
                  if (sameAsShipping) setReceiptId(id);
                })}

                {!loading && !loadError && !sameAsShipping && (
                  <div className="flex flex-col gap-6 pt-6 border-t border-[#ECECEC]">
                    <h4 className="font-montserrat font-bold text-xl text-[#252B42]">Invoice Address</h4>
                    {renderList("receipt-address", receiptId, setReceiptId)}
                  </div>
                )}
              </div>
            )}

            {step === 2 && <PaymentStep />}
          </div>

          <aside className="w-full lg:w-[320px] shrink-0 flex flex-col gap-4 lg:sticky lg:top-6">
            {step === 1 && continueButton}
            {step === 2 && payButton}
            {step === 2 && (
              <div className="bg-white border border-[#ECECEC] rounded-[5px] p-4 flex flex-col gap-2">
                <label htmlFor="cvv-pay" className="font-montserrat font-bold text-sm text-[#252B42]">Card CVV</label>
                <input
                  id="cvv-pay"
                  type="password"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={4}
                  placeholder="CVV"
                  value={cvv}
                  onChange={(event) => setCvv(digitsOnly(event.target.value))}
                  className={inputClass}
                />
                <p className="font-montserrat text-xs leading-4 text-[#737373]">
                  Enter the security code of the selected card. It is only used for this order and is never saved.
                </p>
              </div>
            )}
            {step === 2 && (
              <label className="flex items-start gap-3 bg-white border border-[#ECECEC] rounded-[5px] p-4 cursor-pointer font-montserrat text-xs leading-5 text-[#737373]">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(event) => setAccepted(event.target.checked)}
                  className="w-5 h-5 mt-0.5 shrink-0 accent-[#23A6F0]"
                />
                <span>
                  I have read and accept the <span className="underline text-[#252B42]">Preliminary Information Conditions</span> and{" "}
                  <span className="underline text-[#252B42]">Distance Sales Agreement</span>.
                </span>
              </label>
            )}
            <OrderSummary />
            {step === 1 && continueButton}
            {step === 2 && payButton}
          </aside>
        </div>
      </section>
    </main>
  );
}