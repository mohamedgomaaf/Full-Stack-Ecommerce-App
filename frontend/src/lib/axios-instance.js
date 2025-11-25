import axios from "axios";

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// axiosInstance.interceptors.request.use((config) => {
//   const tokenString = localStorage.getItem("auth_token");

//   if (tokenString) {
//     let token = tokenString;
//     const parsed = JSON.parse(tokenString);
//     token = parsed?.token || parsed;
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

export default axiosInstance;
