"use client"; // Ensures this component is client-side

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import ActivatePassword from "./pageTwo";
import { SaldoKosongActivate } from "@/components/Saldo/icon/icon";
import "../signin/style.css";

const SignIn: React.FC = () => {
  const [nama_perusahaan, Setnama_perusahaan] = useState<string>("");
  const [email_perusahaan, setemail_perusahaan] = useState<string>("");
  const [phone_perusahaan, setphone_perusahaan] = useState<string>("");
  const [token, setToken] = useState<string>("");

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false); // Untuk kontrol tampilan form password
  const [isTokenExpired, setIsTokenExpired] = useState<boolean>(false);

  const emailRegex = /^[a-zA-Z0-9._%]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+62[1-9]\d{8,11}$/;

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setemail_perusahaan(e.target.value);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Ganti semua angka di awal dengan "+62"
    if (/^\d/.test(value)) {
      value = "+62" + value.replace(/^\d+/, "");
    }

    // Pastikan hanya angka yang diizinkan
    value = value.replace(/[^0-9+]/g, "");

    setphone_perusahaan(value);
  };

  // Validate email and phone number
  const isEmailValid = emailRegex.test(email_perusahaan);
  const isPhoneValid = phoneRegex.test(phone_perusahaan);

  // Disable button unless all fields are valid
  const isButtonDisabled = nama_perusahaan === "" || !isEmailValid || !isPhoneValid;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true); // Tampilkan komponen SignUpPassword setelah submit
  };

  useEffect(() => {
    // Ambil token dari URL
    const queryParams = new URLSearchParams(window.location.search);
    const token = queryParams.get("token");

    if (token) {
      // Pastikan token tersedia
      axios
        .get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/entreprise/check/aktivasi/token`, {
          headers: {
            Authorization: `${token}`,
          },
        })
        .then((response) => {
          if (response.data.message === "success") {
            const { nama_perusahaan, email_perusahaan, phone_perusahaan } = response.data.data;
            Setnama_perusahaan(nama_perusahaan);
            setemail_perusahaan(email_perusahaan);
            setphone_perusahaan(phone_perusahaan);
            setToken(token);
          } else {
            // Jika token tidak valid, arahkan ke halaman login
            window.location.href = "/";
          }
        })
        .catch((error) => {
          if (error.response && error.response.status === 401) {
            // Tampilkan popup token kadaluarsa
            setIsTokenExpired(true);
          } else {
            console.error("Error fetching data:", error);
          }
        });
    } else {
      // Jika tidak ada token, arahkan ke halaman login
      window.location.href = "/";
    }
  }, []);

  return (
    <>
      {/* Popup untuk token kadaluarsa */}
      {isTokenExpired && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50">
          <div className="bg-white  py-8 px-1 md:px-15 rounded-3xl shadow-lg text-center  ">
            <div className="flex justify-center -mt-12">
              <SaldoKosongActivate />
            </div>

            <h2 className="text-xl font-semibold mb-4 -mt-4">Tautan aktivasi Anda telah kedaluwarsa.</h2>
            <p className="text-gray-600 text-[12px] md:text-base">
              Silahkan hubungi Tim kami untuk mendapatkan <br /> tautan aktivasi yang baru.
            </p>
            <button className="mt-4 bg-primary text-white py-2 px-13 rounded-full" onClick={() => (window.location.href = "/")}>
              Lanjutkan
            </button>
          </div>
        </div>
      )}

      {!isSubmitted ? (
        <section className="">
          <div className="text-primarydark">
            <div className="border border-gray-100 flex flex-col justify-center w-full md:w-[550px] mx-auto bg-white rounded-2xl py-10 px-8 my-13">
              <div className="flex items-center mb-6 text-2xl font-semibold">
                <Image className="mr-2" src="/images/logo/logo-udin.svg" alt="logo" width={112} height={32} />
              </div>
              <div className="my-3 text-[#181818] text-lg font-bold">Aktivasi</div>
              <p className="text-[#959595] text-sm">Silakan aktivasi untuk mulai kelola semua transaksi dalam satu dashboard dengan mudah dan efiesien.</p>
              <form onSubmit={handleSubmit} className="flex flex-col my-6 text-sm">
                {/* NAMA PERUSAHAAN  */}
                <div className="md:flex justify-between gap-3 ">
                  <div className="w-full flex flex-col">
                    <label htmlFor="namaPerusahaan" className="mb-1">
                      Nama Perusahaan
                    </label>
                    <input
                      id="namaPerusahaan"
                      type="text"
                      placeholder="Masukan Nama Perusahaan"
                      className=" mb-4 outline-none placeholder:text-[#B7B7B7] placeholder:capitalize p-4 uppercase cursor-pointer"
                      value={nama_perusahaan}
                      onChange={(e) => Setnama_perusahaan(e.target.value)}
                      readOnly
                    />
                  </div>
                </div>

                {/* EMAIL DAN NO TELPN */}
                <div className="md:flex justify-between gap-3">
                  <div className="flex flex-col w-full">
                    <label htmlFor="email" className="mb-1">
                      Email Perusahaan
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Masukan Nama Perusahaan"
                      className={`mb-4 outline-none placeholder:text-[#B7B7B7] p-4 cursor-pointer ${!isEmailValid && email_perusahaan ? "border border-red-500 rounded-2xl" : ""}`}
                      value={email_perusahaan}
                      onChange={handleEmailChange}
                      readOnly
                    />
                    {!isEmailValid && email_perusahaan && <p className="text-red-500 -mt-3">Format email tidak valid</p>}
                  </div>
                </div>

                {/* KATEGORI PERUSAHAAN DAN LINK WEB*/}
                <div className="md:flex justify-between gap-3">
                  <div className="flex flex-col w-full">
                    <label htmlFor="noTlpn" className="mb-1">
                      Nomor Telepon Perusahaan
                    </label>
                    <input
                      id="noTlpn"
                      type="text"
                      placeholder="Masukan No Telepon"
                      className={`outline-none placeholder:text-[#B7B7B7] p-4 cursor-pointer ${!isPhoneValid && phone_perusahaan ? "border border-red-500 rounded-2xl" : ""}`}
                      value={phone_perusahaan}
                      onChange={handlePhoneChange}
                      maxLength={15}
                      readOnly
                    />
                    {!isPhoneValid && phone_perusahaan && <p className="text-red-500 mb-4">Format nomor telepon tidak valid</p>}
                  </div>
                </div>

                <div className="flex gap-3 w-full mt-5">
                  <button type="submit" className={`bg-primary text-white py-3 rounded-full w-full ${isButtonDisabled ? "bg-slate-100 text-gray-200 cursor-not-allowed" : "hover:opacity-80"}`} disabled={isButtonDisabled}>
                    Selanjutnya
                  </button>
                </div>
              </form>
              <div className="text-center">
                Sudah memiliki akun?{" "}
                <Link href="/">
                  <span className="text-primary font-semibold"> Mulai Masuk</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        // Setelah form dikirim, tampilkan komponen SignUpPassword dengan mengoper data
        <ActivatePassword nama_perusahaan={nama_perusahaan} email_perusahaan={email_perusahaan} phone_perusahaan={phone_perusahaan} token={token} />
      )}
    </>
  );
};

export default SignIn;
