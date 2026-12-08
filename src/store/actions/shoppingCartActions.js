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