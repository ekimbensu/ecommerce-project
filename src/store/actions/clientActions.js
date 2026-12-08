import api, { setAuthToken } from "../../api/axiosInstance";

export const SET_USER = "SET_USER";
export const SET_ROLES = "SET_ROLES";
export const SET_THEME = "SET_THEME";
export const SET_LANGUAGE = "SET_LANGUAGE";
export const SET_ADDRESS_LIST = "SET_ADDRESS_LIST";
export const SET_CREDIT_CARDS = "SET_CREDIT_CARDS";

export const setUser = (user) => ({ type: SET_USER, payload: user });
export const setRoles = (roles) => ({ type: SET_ROLES, payload: roles });
export const setTheme = (theme) => ({ type: SET_THEME, payload: theme });
export const setLanguage = (language) => ({ type: SET_LANGUAGE, payload: language });
export const setAddressList = (addressList) => ({ type: SET_ADDRESS_LIST, payload: addressList });
export const setCreditCards = (creditCards) => ({ type: SET_CREDIT_CARDS, payload: creditCards });

export const fetchRolesIfNeeded = () => (dispatch, getState) => {
  const { roles } = getState().client;
  if (roles.length > 0) return Promise.resolve();
  return api.get("/roles").then((res) => {
    dispatch(setRoles(res.data));
  });
};

export const loginUser = ({ email, password, remember }) => async (dispatch) => {
  const res = await api.post("/login", { email, password });
  dispatch(setUser(res.data));
  setAuthToken(res.data.token);
  if (remember) localStorage.setItem("token", res.data.token);
  else localStorage.removeItem("token");
  return res.data;
};

export const autoLogin = () => async (dispatch) => {
  const token = localStorage.getItem("token");
  if (!token) return;

  setAuthToken(token);
  try {
    const res = await api.get("/verify");
    dispatch(setUser(res.data));
    localStorage.setItem("token", res.data.token);
    setAuthToken(res.data.token);
  } catch (error) {
    if (error.response) {
      localStorage.removeItem("token");
      setAuthToken(null);
    }
  }
};

export const fetchAddressList = () => async (dispatch) => {
  const res = await api.get("/user/address");
  dispatch(setAddressList(res.data));
  return res.data;
};

export const addAddress = (data) => async (dispatch) => {
  const res = await api.post("/user/address", data);
  await dispatch(fetchAddressList());
  return res.data["0"] || res.data;
};

export const updateAddress = (data) => async (dispatch) => {
  await api.put("/user/address", data);
  await dispatch(fetchAddressList());
};

export const deleteAddress = (addressId) => async (dispatch) => {
  await api.delete(`/user/address/${addressId}`);
  await dispatch(fetchAddressList());
};

export const fetchCardList = () => async (dispatch) => {
  const res = await api.get("/user/card");
  dispatch(setCreditCards(res.data));
  return res.data;
};

export const addCard = (data) => async (dispatch) => {
  const res = await api.post("/user/card", data);
  await dispatch(fetchCardList());
  return res.data["0"] || res.data;
};

export const updateCard = (data) => async (dispatch) => {
  await api.put("/user/card", data);
  await dispatch(fetchCardList());
};

export const deleteCard = (cardId) => async (dispatch) => {
  await api.delete(`/user/card/${cardId}`);
  await dispatch(fetchCardList());
};