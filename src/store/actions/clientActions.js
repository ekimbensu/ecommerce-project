import api from "../../api/axiosInstance";

export const SET_USER = "SET_USER";
export const SET_ROLES = "SET_ROLES";
export const SET_THEME = "SET_THEME";
export const SET_LANGUAGE = "SET_LANGUAGE";

export const setUser = (user) => ({ type: SET_USER, payload: user });
export const setRoles = (roles) => ({ type: SET_ROLES, payload: roles });
export const setTheme = (theme) => ({ type: SET_THEME, payload: theme });
export const setLanguage = (language) => ({ type: SET_LANGUAGE, payload: language });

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
  if (remember) localStorage.setItem("token", res.data.token);
  else localStorage.removeItem("token");
  return res.data;
};