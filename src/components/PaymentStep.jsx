import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { CreditCard, Loader2, Trash2 } from "lucide-react";
import { addCard, deleteCard, fetchCardList, updateCard } from "../store/actions/clientActions";
import { setPayment } from "../store/actions/shoppingCartActions";
import { calculateSummary, formatPrice } from "../utils/cartHelpers";
import { cardBrand, digitsOnly, formatCardNumber, installmentOptions, isExpired, maskCardNumber } from "../utils/cardHelpers";

const inputClass = "w-full h-[48px] bg-[#F9F9F9] border border-[#DDDDDD] rounded-[5px] px-[16px] font-montserrat text-sm text-[#252B42]";
const labelClass = "font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#252B42]";
const errorClass = "font-montserrat text-xs leading-4 text-[#E74040]";

const months = Array.from({ length: 12 }, (_, index) => index + 1);

function CardForm({ card, canCancel, onCancel, onSaved }) {
  const dispatch = useDispatch();
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(card);
  const currentYear = new Date().getFullYear();
  const baseYears = Array.from({ length: 16 }, (_, index) => currentYear + index);
  const years = card && !baseYears.includes(Number(card.expire_year)) ? [Number(card.expire_year), ...baseYears] : baseYears;

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      card_no: card ? formatCardNumber(card.card_no) : "",
      name_on_card: card ? card.name_on_card : "",
      expire_month: card ? String(card.expire_month) : "",
      expire_year: card ? String(card.expire_year) : "",
      cvv: "",
    },
  });

  const onSubmit = async (data) => {
    setSaving(true);
    const payload = {
      card_no: digitsOnly(data.card_no),
      expire_month: Number(data.expire_month),
      expire_year: Number(data.expire_year),
      name_on_card: data.name_on_card.trim(),
    };

    try {
      if (isEdit) {
        await dispatch(updateCard({ ...payload, id: card.id }));
        toast.success("Card updated");
        onSaved({ ...payload, id: card.id });
      } else {
        const created = await dispatch(addCard(payload));
        toast.success("Card added");
        onSaved(created);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Card could not be saved");
      setSaving(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-[6px]">
        <label className={labelClass} htmlFor="card_no">Card Number</label>
        <input
          id="card_no"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="0000 0000 0000 0000"
          className={inputClass}
          {...register("card_no", {
            required: "Card number is required",
            onChange: (event) => {
              event.target.value = formatCardNumber(event.target.value);
            },
            validate: (value) => digitsOnly(value).length === 16 || "Card number must be 16 digits",
          })}
        />
        {errors.card_no && <p className={errorClass}>{errors.card_no.message}</p>}
      </div>

      <div className="flex flex-col gap-[6px]">
        <label className={labelClass} htmlFor="name_on_card">Name on Card</label>
        <input
          id="name_on_card"
          type="text"
          autoComplete="off"
          className={inputClass}
          {...register("name_on_card", {
            required: "Name on card is required",
            minLength: { value: 3, message: "Name must be at least 3 characters" },
          })}
        />
        {errors.name_on_card && <p className={errorClass}>{errors.name_on_card.message}</p>}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="flex flex-col gap-[6px]">
          <label className={labelClass} htmlFor="expire_month">Month</label>
          <select
            id="expire_month"
            className={inputClass}
            {...register("expire_month", {
              required: "Month is required",
              validate: (value) =>
                !getValues("expire_year") || !isExpired(value, getValues("expire_year")) || "Card is expired",
            })}
          >
            <option value="">Month</option>
            {months.map((month) => (
              <option key={month} value={month}>{String(month).padStart(2, "0")}</option>
            ))}
          </select>
          {errors.expire_month && <p className={errorClass}>{errors.expire_month.message}</p>}
        </div>

        <div className="flex flex-col gap-[6px]">
          <label className={labelClass} htmlFor="expire_year">Year</label>
          <select id="expire_year" className={inputClass} {...register("expire_year", { required: "Year is required" })}>
            <option value="">Year</option>
            {years.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          {errors.expire_year && <p className={errorClass}>{errors.expire_year.message}</p>}
        </div>

        {!isEdit && (
          <div className="flex flex-col gap-[6px] col-span-2 sm:col-span-1">
            <label className={labelClass} htmlFor="cvv">CVV</label>
            <input
              id="cvv"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              className={inputClass}
              {...register("cvv", {
                required: "CVV is required",
                pattern: { value: /^\d{3,4}$/, message: "CVV must be 3 or 4 digits" },
              })}
            />
            {errors.cvv && <p className={errorClass}>{errors.cvv.message}</p>}
          </div>
        )}
      </div>

      {!isEdit && <p className="font-montserrat text-xs leading-4 text-[#737373]">The CVV code is only checked here and is never saved.</p>}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="flex items-center justify-center gap-2 h-[46px] px-8 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {saving && <Loader2 size={18} className="animate-spin" />}
          {isEdit ? "Update Card" : "Save Card"}
        </button>
        {canCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="h-[46px] px-8 border border-[#BDBDBD] text-[#737373] rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px]"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default function PaymentStep() {
  const dispatch = useDispatch();
  const cards = useSelector((state) => state.client.creditCards);
  const cart = useSelector((state) => state.shoppingCart.cart);
  const { grandTotal } = calculateSummary(cart);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [mode, setMode] = useState("list");
  const [editing, setEditing] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [installmentCount, setInstallmentCount] = useState(1);
  const [secure3d, setSecure3d] = useState(false);

  const loadCards = () => {
    setLoading(true);
    setLoadError(false);
    dispatch(fetchCardList())
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCards();
  }, []);

  useEffect(() => {
    if (cards.length === 0) {
      setSelectedId(null);
      return;
    }
    if (!cards.some((item) => item.id === selectedId)) {
      const usable = cards.find((item) => !isExpired(item.expire_month, item.expire_year));
      setSelectedId(usable ? usable.id : null);
    }
  }, [cards]);

  const selectedCard = cards.find((item) => item.id === selectedId);
  const options = installmentOptions(grandTotal);

  useEffect(() => {
    if (!selectedCard || grandTotal <= 0 || isExpired(selectedCard.expire_month, selectedCard.expire_year)) {
      dispatch(setPayment({}));
      return;
    }
    const installment = options.find((option) => option.count === installmentCount);
    dispatch(setPayment({ card: selectedCard, installment, secure3d }));
  }, [selectedId, cards, installmentCount, secure3d, grandTotal]);

  const handleSaved = (card) => {
    setMode("list");
    setEditing(null);
    if (card && card.id) setSelectedId(card.id);
  };

  const handleDelete = async (card) => {
    if (!window.confirm("Delete this card?")) return;
    try {
      await dispatch(deleteCard(card.id));
      toast.success("Card deleted");
      if (editing && editing.id === card.id) {
        setEditing(null);
        setMode("list");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Card could not be deleted");
    }
  };

  const showForm = mode !== "list" || cards.length === 0;

  return (
    <div className="bg-white border border-[#ECECEC] rounded-[5px]">
      <div className="flex items-start gap-4 px-6 py-5 border-b border-[#ECECEC]">
        <input type="radio" checked readOnly className="w-5 h-5 mt-1 accent-[#23A6F0]" />
        <div className="flex flex-col gap-1">
          <h4 className="font-montserrat font-bold text-xl text-[#252B42]">Pay with Card</h4>
          <p className="font-montserrat text-sm text-[#737373]">You can pay securely with your bank or credit card.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <h5 className="font-montserrat font-bold text-lg text-[#252B42]">Card Information</h5>
            {!loading && !loadError && cards.length > 0 && !showForm && (
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setMode("new");
                }}
                className="font-montserrat text-sm underline text-[#737373]"
              >
                Pay with another card
              </button>
            )}
            {!loading && !loadError && cards.length > 0 && showForm && (
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setMode("list");
                }}
                className="font-montserrat text-sm underline text-[#737373]"
              >
                Use a saved card
              </button>
            )}
          </div>

          {loading && (
            <div className="flex items-center justify-center min-h-[200px]">
              <Loader2 size={48} className="animate-spin text-[#23A6F0]" />
            </div>
          )}

          {!loading && loadError && (
            <div className="flex flex-col items-center justify-center gap-4 min-h-[200px]">
              <p className="font-montserrat font-bold text-base text-[#E74040]">Cards could not be loaded.</p>
              <button
                type="button"
                onClick={loadCards}
                className="h-[46px] px-8 bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px]"
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !loadError && showForm && (
            <CardForm
              key={editing ? editing.id : "new"}
              card={editing}
              canCancel={cards.length > 0}
              onCancel={() => {
                setEditing(null);
                setMode("list");
              }}
              onSaved={handleSaved}
            />
          )}

          {!loading && !loadError && !showForm && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {cards.map((card) => {
                const expired = isExpired(card.expire_month, card.expire_year);
                const selected = selectedId === card.id;
                return (
                  <div key={card.id} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <label className={`flex items-center gap-2 min-w-0 font-montserrat font-bold text-sm text-[#252B42] ${expired ? "" : "cursor-pointer"}`}>
                        <input
                          type="radio"
                          name="saved-card"
                          disabled={expired}
                          checked={selected}
                          onChange={() => setSelectedId(card.id)}
                          className="w-4 h-4 accent-[#23A6F0]"
                        />
                        <span className="truncate">{card.name_on_card}</span>
                      </label>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(card);
                            setMode("edit");
                          }}
                          className="font-montserrat text-xs underline text-[#737373]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(card)}
                          aria-label="Delete card"
                          className="text-[#737373] hover:text-[#E74040]"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div
                      onClick={() => {
                        if (!expired) setSelectedId(card.id);
                      }}
                      className={`flex flex-col gap-4 rounded-[5px] border p-4 font-montserrat ${
                        selected ? "border-[#23A6F0] bg-[#F0F9FF]" : "border-[#ECECEC] bg-[#F9F9F9]"
                      } ${expired ? "opacity-60" : "cursor-pointer"}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[#252B42]">{cardBrand(card.card_no)}</span>
                        <CreditCard size={22} className="text-[#23A6F0]" />
                      </div>
                      <p className="text-sm tracking-wider text-[#252B42]">{maskCardNumber(card.card_no)}</p>
                      <p className="text-xs text-right text-[#737373]">
                        {expired && <span className="font-bold text-[#E74040] mr-2">Expired</span>}
                        {String(card.expire_month).padStart(2, "0")}/{card.expire_year}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 lg:border-l lg:border-[#ECECEC] lg:pl-6">
          <div className="flex flex-col gap-1">
            <h5 className="font-montserrat font-bold text-lg text-[#252B42]">Installment Options</h5>
            <p className="font-montserrat text-sm text-[#737373]">Choose the installment option that suits your card.</p>
          </div>

          {selectedCard && !isExpired(selectedCard.expire_month, selectedCard.expire_year) ? (
            <div className="border border-[#ECECEC] rounded-[5px] overflow-hidden">
              <div className="grid grid-cols-2 bg-[#F9F9F9] border-b border-[#ECECEC] px-4 py-3 font-montserrat font-bold text-sm text-[#252B42]">
                <span>Installments</span>
                <span>Monthly Payment</span>
              </div>
              {options.map((option) => (
                <label
                  key={option.count}
                  className="grid grid-cols-2 items-center px-4 py-3 border-b border-[#ECECEC] last:border-b-0 cursor-pointer font-montserrat text-sm"
                >
                  <span className="flex items-center gap-2 font-bold text-[#252B42]">
                    <input
                      type="radio"
                      name="installment"
                      checked={installmentCount === option.count}
                      onChange={() => setInstallmentCount(option.count)}
                      className="w-4 h-4 accent-[#23A6F0]"
                    />
                    {option.count === 1 ? "Single payment" : `${option.count} installments`}
                  </span>
                  <span className="font-bold text-[#23A6F0]">
                    {option.count === 1 ? formatPrice(option.total) : `${option.count} x ${formatPrice(option.monthly)}`}
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <p className="font-montserrat text-sm text-[#737373] border border-dashed border-[#BDBDBD] rounded-[5px] p-4">
              Select a card to see the installment options.
            </p>
          )}
        </div>
      </div>

      <label className="flex items-center gap-3 px-6 pb-6 cursor-pointer font-montserrat text-sm text-[#252B42]">
        <input
          type="checkbox"
          checked={secure3d}
          onChange={(event) => setSecure3d(event.target.checked)}
          className="w-5 h-5 accent-[#23A6F0]"
        />
        <span>
          <span className="font-bold">3D Secure</span> payment
        </span>
      </label>
    </div>
  );
}