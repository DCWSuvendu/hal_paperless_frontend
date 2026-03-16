import axios from "axios";

const axiosInstance = axios.create({
  withCredentials: true,
  baseURL: import.meta.env.VITE_BASE_URL,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if ([401, 403].includes(error?.response?.status)) {
      // Cookie is invalid or expired – the App.jsx whoami check will handle redirect
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
