import axios from "axios";
import { store } from "../store/store";
import { updateAccessToken, logout } from "../slices/userSlice";

const axiosInstance = axios.create({
  baseURL: "http://localhost:4000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ------------------- Attach Access Token -------------------
axiosInstance.interceptors.request.use((config) => {
  const state = store.getState();
  const token = state.user.accessToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ------------------- Refresh Logic -------------------
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });

  failedQueue = [];
};

axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalReq = error.config;

    if (error.response?.status === 401 && !originalReq._retry) {
      originalReq._retry = true;

      const state = store.getState();
      const refreshToken = state.user.refreshToken;

      if (!refreshToken) {
        store.dispatch(logout());
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then((newToken) => {
            originalReq.headers.Authorization = "Bearer " + newToken;
            return axiosInstance(originalReq);
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;

      try {
        const res = await axios.post("http://localhost:4000/api/refresh", {
          refreshToken,
        });

        const newAccessToken = res.data.accessToken;

        // Update Redux state
        store.dispatch(updateAccessToken(newAccessToken));

        processQueue(null, newAccessToken);

        originalReq.headers.Authorization = "Bearer " + newAccessToken;
        return axiosInstance(originalReq);
      } catch (err) {
        processQueue(err, null);

        // Logout if refresh fails
        store.dispatch(logout());
        window.location.href = "/login";

        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
