import api from "../../api/axiosInstance";

export const SET_CART = "SET_CART";
export const SET_PAYMENT = "SET_PAYMENT";
export const SET_ADDRESS = "SET_ADDRESS";

export const setCart = (cart) => ({ type: SET_CART, payload: cart });
export const setPayment = (payment) => ({ type: SET_PAYMENT, payload: payment });
export const setAddress = (address) => ({ type: SET_ADDRESS, payload: address });

export const addToCart = (product) => (dispatch, getState) => {
  const { cart } = getState().shoppingCart;
  const exists = cart.some((item) => item.product.id === product.id);

  const newCart = exists
    ? cart.map((item) => (item.product.id === product.id ? { ...item, count: item.count + 1 } : item))
    : [...cart, { count: 1, checked: true, product }];

  dispatch(setCart(newCart));
};

export const increaseCount = (productId) => (dispatch, getState) => {
  const { cart } = getState().shoppingCart;
  const newCart = cart.map((item) => {
    if (item.product.id !== productId) return item;
    const limit = item.product.stock > 0 ? item.product.stock : Infinity;
    return item.count < limit ? { ...item, count: item.count + 1 } : item;
  });
  dispatch(setCart(newCart));
};

export const decreaseCount = (productId) => (dispatch, getState) => {
  const { cart } = getState().shoppingCart;
  const newCart = cart.map((item) =>
    item.product.id === productId && item.count > 1 ? { ...item, count: item.count - 1 } : item
  );
  dispatch(setCart(newCart));
};

export const removeFromCart = (productId) => (dispatch, getState) => {
  const { cart } = getState().shoppingCart;
  dispatch(setCart(cart.filter((item) => item.product.id !== productId)));
};

export const toggleChecked = (productId) => (dispatch, getState) => {
  const { cart } = getState().shoppingCart;
  const newCart = cart.map((item) =>
    item.product.id === productId ? { ...item, checked: !item.checked } : item
  );
  dispatch(setCart(newCart));
};

export const toggleAllChecked = (checked) => (dispatch, getState) => {
  const { cart } = getState().shoppingCart;
  dispatch(setCart(cart.map((item) => ({ ...item, checked }))));
};

export const createOrder = (payload) => async (dispatch, getState) => {
  const res = await api.post("/order", payload);
  const { cart } = getState().shoppingCart;
  dispatch(setCart(cart.filter((item) => !item.checked)));
  dispatch(setPayment({}));
  dispatch(setAddress({}));
  return res.data;
};