import axios from "axios";
import store from "../redux/store";
import { logout, setTokens } from "../redux/slice/authslice";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL}`,
});

api.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = store.getState().auth.refreshToken;

        const { data } = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/users/refresh`,
          { refreshToken },
        );

        store.dispatch(setTokens(data));
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;

        return api(originalRequest);
      } catch {
        store.dispatch(logout());
      }
    }

    return Promise.reject(error);
  },
);

export default api;
