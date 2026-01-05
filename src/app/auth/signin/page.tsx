"use client"; // Ensures this component is client-side

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IconEye, IconEyeOff } from "../icons"; // Ensure icons are properly imported
import "./style.css";
import axios from "axios"; // Pastikan Axios diimpor
import { setCookie } from "cookies-next";

const SignIn: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null); // Tambahkan state untuk error login

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };

  // Regex untuk validasi email dan password
  const emailRegex = /^[a-zA-Z0-9._%]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}$/;

  const validateEmail = (email: string) => {
    if (!emailRegex.test(email)) {
      setEmailError("");
    } else {
      setEmailError(null);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    validateEmail(e.target.value);
    setLoginError(null);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setLoginError(null);
  };

  const isButtonDisabled = email === "" || password === "" || emailError !== null || passwordError !== null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent page refresh on submit

    // Sending data using Axios
    axios
      .post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/entreprise/login`, { email, password })
      .then((response) => {
        // If login is successful, redirect to dashboard
        if (response.data && response.data.token && response.data.refreshToken) {
          setCookie("token", response.data.token, { path: "/" });
          setCookie("refreshToken", response.data.refreshToken, { path: "/" });
          localStorage.setItem("mode", "production");

          window.location.href = "/dashboard";
        } else {
          // setError("Token tidak ditemukan.");
        }
      })
      .catch((error) => {
        if (error.response) {
          // Handle errors based on server response
          if (error.response.status === 401) {
            setLoginError("Email atau Password yang Anda masukkan salah.");
          } else if (error.response.status === 404) {
            setLoginError("Akun anda belum terdaftar");
          } else {
            setLoginError("Terjadi kesalahan, silakan coba lagi");
          }
        } else {
          setLoginError("Terjadi kesalahan, silakan coba lagi");
        }
      });
  };

  return (
    <>
      <section className="">
        <div className="text-primarydark">
          <div className="border border-gray-100 flex flex-col justify-center w-full md:w-[550px] mx-auto bg-white rounded-2xl py-10 px-8 my-13">
            <Link href="#" className="flex items-center mb-6 text-2xl font-semibold">
              <Image className="mr-2" src="/images/logo/logo-udin.svg" alt="logo" width={112} height={32} />
            </Link>
            <div className="my-3 text-[#181818] text-lg font-bold">Masuk Ke Dashboard</div>
            <p className="text-[#959595] text-sm">Silakan login untuk kelola semua transaksi dalam satu dashboard dengan mudah dan efisien.</p>
            <form action="" className="flex flex-col my-6 text-sm" onSubmit={handleSubmit}>
              <label htmlFor="email" className="mb-1">
                Email
              </label>
              <input id="email" type="email" placeholder="Masukan Email" className="mb-4 outline-none placeholder:text-[#B7B7B7] p-4" value={email} onChange={handleEmailChange} />
              <label htmlFor="password" className="mb-1">
                Password
              </label>
              <div className="relative mb-4">
                <input id="password" type={showPassword ? "text" : "password"} placeholder="Masukan Password" className="w-full p-4 outline-none placeholder:text-[#B7B7B7]" value={password} onChange={handlePasswordChange} />
                <button type="button" className="absolute right-4 top-4" onClick={handleTogglePasswordVisibility}>
                  {showPassword ? <IconEye /> : <IconEyeOff />}
                </button>
              </div>
              {loginError && <p className="text-red-500 text-sm mb-3">{loginError}</p>} {/* Menampilkan pesan error login */}
              <button type="submit" className={`bg-primary text-white py-3 rounded-full ${isButtonDisabled ? "bg-slate-200 text-gray-200 cursor-not-allowed" : "hover:opacity-80"}`} disabled={isButtonDisabled}>
                Masuk
              </button>
              <p className="my-5 text-center">
                Belum memiliki akun ?{" "}
                <span className="text-primary">
                  <Link href="/auth/signup">Daftar Sekarang</Link>
                </span>{" "}
              </p>
              <div className="my-3 flex justify-center items-center gap-3">
                <div className=" w-full h-[1px] bg-[#DDE5E9]"></div>
                <p className="text-sm text-[#D9D9D9] font-bold ">Atau</p>
                <div className=" w-full h-[1px] bg-[#DDE5E9]"></div>
              </div>
              <button className="py-2  rounded-full border border-[#DDE5E9]  mt-3  text-[#4A4D4F]">
                <Link className=" flex justify-center items-center gap-3" href="https://id-id.facebook.com/login.php/">
                  <Image className="mr-2" src="/images/logo/google.svg" alt="logo" width={30} height={30} /> Masuk dengan Google
                </Link>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default SignIn;
