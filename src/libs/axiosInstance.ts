"use server";
import axios, { InternalAxiosRequestConfig } from "axios";
import { setCookie, deleteCookie } from "cookies-next";
import { getCookie } from "cookies-next";
import { cookies } from "next/headers";
import Cookies from "js-cookie";

const axiosInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_BASE_URL}`,
});

// Fungsi untuk menyetel header Authorization
const setAuthorizationHeader = (token: string) => {
  axiosInstance.defaults.headers.common["Authorization"] = `${token}`;
};

// Fungsi untuk menyimpan token baru di cookie dan menyetel header
const setToken = (token: string, refreshToken: string) => {
  setCookie("token", token, { path: "/", httpOnly: true });
  setCookie("refreshToken", refreshToken, { path: "/", httpOnly: true });
  setAuthorizationHeader(token);
};

// Fungsi untuk menghapus token dari cookie dan menghapus header Authorization
export const removeToken = () => {
  deleteCookie("token");
  deleteCookie("refreshToken");
  delete axiosInstance.defaults.headers.common["Authorization"];
};

// Array untuk menyimpan permintaan yang menunggu refresh token selesai
let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

// Fungsi untuk menambahkan permintaan yang menunggu refresh token
const subscribeTokenRefresh = (callback: (token: string) => void) => {
  refreshSubscribers.push(callback);
};

// Fungsi untuk memberi tahu semua permintaan yang tertunda bahwa token baru telah diterima
const onRefreshed = (token: string) => {
  refreshSubscribers.forEach((callback) => callback(token));
  refreshSubscribers = [];
};

// Interceptor untuk menyetel token ke header setiap permintaan
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const cookieStore = cookies();
    const token = cookieStore.get("token")?.value;
    config.headers = config.headers || {};
    if (typeof window === "undefined") {
      if (token) {
        config.headers["Authorization"] = token;
      }
    } else {
      const clientToken = getCookie("token");
      if (clientToken) {
        config.headers["Authorization"] = clientToken;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor untuk menangani error 401 (Unauthorized)
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Cek apakah error adalah 401 dan apakah permintaan sudah diulang
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Jika tidak sedang refresh token, mulai proses refresh
      if (!isRefreshing) {
        isRefreshing = true;

        // Mengambil token dan refreshToken dari js-cookie
        const refreshToken = Cookies.get("refreshToken"); // Mengambil refresh token dari cookies

        try {
          const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/entreprise/refresh-token`, {
            headers: {
              Authorization: `${refreshToken}`, // Menggunakan refreshToken yang lama
            },
          });

          const { token: newToken, refreshToken: newRefreshToken } = response.data.data;

          // Simpan token baru di cookie dan setel ke header
          Cookies.set("token", newToken);
          Cookies.set("refreshToken", newRefreshToken);

          // Beri tahu semua permintaan yang tertunda bahwa token baru telah diterima
          onRefreshed(newToken);

          isRefreshing = false;

          // Ulangi permintaan asli dengan token baru
          return axiosInstance(originalRequest);
        } catch (refreshError) {
          // Jika refresh token gagal, hapus token dari cookie
          Cookies.remove("token");
          Cookies.remove("refreshToken");
          isRefreshing = false;
          return Promise.reject(refreshError);
        }
      }

      // Jika sedang dalam proses refresh, tambahkan permintaan ke dalam antrian
      return new Promise((resolve) => {
        subscribeTokenRefresh((newToken) => {
          originalRequest.headers["Authorization"] = `${newToken}`;
          resolve(axiosInstance(originalRequest));
        });
      });
    }

    return Promise.reject(error);
  }
);

// Fungsi untuk refresh token otomatis setiap 15 detik
const refreshTokenAutomatically = () => {
  setInterval(async () => {
    // Ambil token dan refreshToken dari cookies
    const refreshToken = Cookies.get("refreshToken");

    if (refreshToken && !isRefreshing) {
      isRefreshing = true;
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/entreprise/refresh-token`, {
          headers: {
            Authorization: `${refreshToken}`, // Menggunakan refreshToken yang lama
          },
        });

        const { token: newToken, refreshToken: newRefreshToken } = response.data.data;

        // Simpan token baru di cookie dan setel ke header
        setToken(newToken, newRefreshToken);

        isRefreshing = false;
      } catch (refreshError) {
        console.error("Gagal refresh token otomatis:", refreshError);
        removeToken(); // Menghapus token jika gagal
        isRefreshing = false;
      }
    }
  }, 15000); // 15 detik
};

// Mulai proses refresh token otomatis
refreshTokenAutomatically();

export default axiosInstance;
