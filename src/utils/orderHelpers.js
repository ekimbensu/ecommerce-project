import { digitsOnly } from "./cardHelpers";

const pad = (value) => String(value).padStart(2, "0");

export const formatOrderDate = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

const cardNumberValue = (cardNo) => {
  const digits = digitsOnly(cardNo);
  const asNumber = Number(digits);
  return Number.isSafeInteger(asNumber) ? asNumber : digits;
};

export const buildOrderPayload = ({ address, card, cvv, cart, price }) => ({
  address_id: address.id,
  order_date: formatOrderDate(),
  card_no: cardNumberValue(card.card_no),
  card_name: card.name_on_card,
  card_expire_month: Number(card.expire_month),
  card_expire_year: Number(card.expire_year),
  card_ccv: Number(cvv),
  price,
  products: cart
    .filter((item) => item.checked)
    .map((item) => ({
      product_id: item.product.id,
      count: item.count,
      detail: item.product.name,
    })),
});