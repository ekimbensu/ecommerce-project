import {
  SET_CATEGORIES,
  SET_PRODUCT_LIST,
  SET_PRODUCT,
  SET_TOTAL,
  SET_FETCH_STATE,
  SET_LIMIT,
  SET_OFFSET,
  SET_FILTER,
  SET_SORT,
  DEFAULT_LIMIT,
  fetchStates,
} from "../actions/productActions";

const initialState = {
  categories: [],
  productList: [],
  product: {},
  total: 0,
  limit: DEFAULT_LIMIT,
  offset: 0,
  filter: "",
  sort: "",
  fetchState: fetchStates.NOT_FETCHED,
};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CATEGORIES:
      return { ...state, categories: action.payload };
    case SET_PRODUCT_LIST:
      return { ...state, productList: action.payload };
    case SET_PRODUCT:
      return { ...state, product: action.payload };
    case SET_TOTAL:
      return { ...state, total: action.payload };
    case SET_FETCH_STATE:
      return { ...state, fetchState: action.payload };
    case SET_LIMIT:
      return { ...state, limit: action.payload };
    case SET_OFFSET:
      return { ...state, offset: action.payload };
    case SET_FILTER:
      return { ...state, filter: action.payload };
    case SET_SORT:
      return { ...state, sort: action.payload };
    default:
      return state;
  }
}