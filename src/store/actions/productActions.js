import api from "../../api/axiosInstance";

export const SET_CATEGORIES = "SET_CATEGORIES";
export const SET_PRODUCT_LIST = "SET_PRODUCT_LIST";
export const SET_TOTAL = "SET_TOTAL";
export const SET_FETCH_STATE = "SET_FETCH_STATE";
export const SET_LIMIT = "SET_LIMIT";
export const SET_OFFSET = "SET_OFFSET";
export const SET_FILTER = "SET_FILTER";

export const fetchStates = {
  NOT_FETCHED: "NOT_FETCHED",
  FETCHING: "FETCHING",
  FETCHED: "FETCHED",
  FAILED: "FAILED",
};

export const setCategories = (categories) => ({ type: SET_CATEGORIES, payload: categories });
export const setProductList = (productList) => ({ type: SET_PRODUCT_LIST, payload: productList });
export const setTotal = (total) => ({ type: SET_TOTAL, payload: total });
export const setFetchState = (fetchState) => ({ type: SET_FETCH_STATE, payload: fetchState });
export const setLimit = (limit) => ({ type: SET_LIMIT, payload: limit });
export const setOffset = (offset) => ({ type: SET_OFFSET, payload: offset });
export const setFilter = (filter) => ({ type: SET_FILTER, payload: filter });

export const fetchCategoriesIfNeeded = () => (dispatch, getState) => {
  const { categories } = getState().product;
  if (categories.length > 0) return Promise.resolve();
  return api.get("/categories").then((res) => {
    dispatch(setCategories(res.data));
  });
};

export const fetchProducts = (category) => async (dispatch, getState) => {
  const { limit, offset, filter } = getState().product;
  const params = { limit, offset };
  if (category) params.category = category;
  if (filter) params.filter = filter;

  dispatch(setFetchState(fetchStates.FETCHING));
  try {
    const res = await api.get("/products", { params });
    dispatch(setProductList(res.data.products));
    dispatch(setTotal(res.data.total));
    dispatch(setFetchState(fetchStates.FETCHED));
  } catch (error) {
    dispatch(setFetchState(fetchStates.FAILED));
  }
};