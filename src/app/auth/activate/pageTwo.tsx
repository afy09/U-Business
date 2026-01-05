"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IconEye, IconEyeOff } from "../icons"; // Pastikan ikon diimpor dengan benar
import "../signin/style.css";
import { Succses } from "../icons";
import axios from "axios";

interface ActivatePassword {
  nama_perusahaan: string;
  email_perusahaan: string;
  phone_perusahaan: string;
  token: string;
}

const ActivatePassword: React.FC<ActivatePassword> = ({ nama_perusahaan, email_perusahaan, phone_perusahaan, token }) => {
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [popupMessage, setPopupMessage] = useState<string>("");

  // Regex untuk password yang valid
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[?=.*?[#?!@$%^&*-])[A-Za-z\d?=.*?[#?!@$%^&*-]{8,}$/;

  // Fungsi toggle untuk visibilitas password
  const handleTogglePasswordVisibility = () => setShowPassword((prevState) => !prevState);
  const handleToggleConfirmPasswordVisibility = () => setShowConfirmPassword((prevState) => !prevState);

  // Validasi password sesuai dengan regex
  const isPasswordValid = passwordRegex.test(password);

  // Disable button jika password tidak valid atau tidak cocok
  const isButtonDisabled = nama_perusahaan === "" || phone_perusahaan === "" || email_perusahaan === "" || password === "" || confirmPassword === "" || password !== confirmPassword || !isPasswordValid;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/entreprise/aktivasi`,
        {
          password,
          confirm_password: confirmPassword,
        },
        {
          headers: {
            Authorization: token, // Kirim token di header
          },
        }
      );

      if (response.data.message === "success") {
        setShowPopup(true);
        setPopupMessage("Berhasil Membuat Kata Sandi");
      }
    } catch (error) {
      console.error("Error activating:", error);
      setShowPopup(true);
      setPopupMessage("Gagal Membuat Kata Sandi, Silakan Coba Beberapa saat lagi");
    }
  };

  return (
    <>
      <div className="text-primarydark">
        <div className="border border-gray-100 flex flex-col justify-center w-[550px] mx-auto bg-white rounded-2xl py-10 px-8 my-13">
          <Link href="#" className="flex items-center mb-6 text-2xl font-semibold">
            <Image className="mr-2" src="/images/logo/logo-udin.svg" alt="logo" width={112} height={32} />
          </Link>
          <div className="my-3 text-[#181818] text-lg font-bold">Aktivasi</div>
          <p className="text-[#959595] text-sm">Silakan aktivasi untuk mulai kelola semua transaksi dalam satu dashboard dengan mudah dan efiesien.</p>

          <form className="flex flex-col my-6 text-sm" onSubmit={handleSubmit}>
            <label htmlFor="password" className="mb-1">
              Password
            </label>
            <div className="relative mb-4">
              <input id="password" type={showPassword ? "text" : "password"} placeholder="Masukan Password" className="w-full p-4 outline-none placeholder:text-[#B7B7B7]" value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" className="absolute right-4 top-4" onClick={handleTogglePasswordVisibility}>
                {showPassword ? <IconEye /> : <IconEyeOff />}
              </button>
            </div>

            {/* Pesan error jika password tidak valid */}
            {!isPasswordValid && password !== "" && <p className="text-red-500 -mt-4 mb-3">Password harus minimal 8 karakter, mengandung huruf besar, huruf kecil, angka, dan simbol.</p>}

            <label htmlFor="confirmPassword" className="mb-1">
              Konfirmasi Password
            </label>
            <div className="relative mb-4">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Konfirmasi Password"
                className="w-full p-4 outline-none placeholder:text-[#B7B7B7]"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button type="button" className="absolute right-4 top-4" onClick={handleToggleConfirmPasswordVisibility}>
                {showConfirmPassword ? <IconEye /> : <IconEyeOff />}
              </button>
            </div>

            {/* Pesan error jika password dan konfirmasi tidak cocok */}
            {password !== confirmPassword && confirmPassword !== "" && <p className="text-red-500 -mt-4 mb-3">Password tidak cocok</p>}

            <button
              type="submit" // Ubah type menjadi "button" untuk mencegah submit default
              className={`bg-primary text-white py-3 rounded-full ${isButtonDisabled ? "bg-slate-200 text-gray-200 cursor-not-allowed" : "hover:opacity-80"}`}
              disabled={isButtonDisabled}

              // onClick={handleSubmit}
            >
              Aktivasi Sekarang
            </button>

            <p className="my-5 text-center">
              Belum memiliki akun?{" "}
              <span className="text-primary">
                <Link href="/auth/signup">Daftar Sekarang</Link>
              </span>
            </p>
          </form>
        </div>

        {showPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black-2  bg-opacity-40 z-50">
            <div className="bg-white p-7 md:p-14 rounded-3xl shadow-lg text-center">
              <div className="flex justify-center">
                <Succses />
              </div>

              <h2 className="text-[14px] md:text-[18px] text-[#181818] font-bold mt-4">{popupMessage}</h2>

              <Link href="/">
                <button className="mt-6 bg-primary text-white py-2 px-21 rounded-full hover:bg-red-600">Selesai</button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ActivatePassword;
