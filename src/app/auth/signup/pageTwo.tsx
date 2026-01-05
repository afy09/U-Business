"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image"; // Pastikan ikon diimpor dengan benar
import "../signin/style.css";
import { Succses } from "../icons";

interface SignUpPassword {
  nama_perusahaan: string;
  nama_aplikasi: string;
  email_perusahaan: string;
  phone_perusahaan: string;
  id_kategori_perusahaan: string;
  link_aplikasi: string;
  file_npwp_perusahaan: File | null;
  file_logo_aplikasi: File | null;
  alamat: string;
}

export default function SignUpPassword({ nama_perusahaan, nama_aplikasi, email_perusahaan, phone_perusahaan, id_kategori_perusahaan, link_aplikasi, file_npwp_perusahaan, file_logo_aplikasi, alamat }: SignUpPassword) {
  const [nama_direktur, setnama_direktur] = useState<string>("");
  const [nama_penanggung_jawab, setnama_penanggung_jawab] = useState<string>("");
  const [email_direktur, setemail_direktur] = useState<string>("");
  const [phone_direktur, setphone_direktur] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Mencegah reload halaman
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("nama_perusahaan", nama_perusahaan);
    formData.append("nama_aplikasi", nama_aplikasi);
    formData.append("email_perusahaan", email_perusahaan);
    formData.append("phone_perusahaan", phone_perusahaan);
    formData.append("id_kategori_perusahaan", id_kategori_perusahaan);
    formData.append("link_aplikasi", link_aplikasi);
    formData.append("file_npwp_perusahaan", file_npwp_perusahaan as Blob);
    formData.append("file_logo_aplikasi", file_logo_aplikasi as Blob);
    formData.append("alamat", alamat);

    // Tambahkan data baru ke dalam formData
    formData.append("nama_direktur", nama_direktur);
    formData.append("nama_penanggung_jawab", nama_penanggung_jawab);
    formData.append("email_direktur", email_direktur);
    formData.append("phone_direktur", phone_direktur);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/entreprise/daftar`, {
        method: "POST",
        body: formData,
      });

      if (response.status === 200) {
        setShowPopup(true);
      }

      // Handle sukses (misalnya redirect atau memberi tahu pengguna)
    } catch (error) {
      alert("gagal mengirim data");
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false); // Set kembali setelah proses selesai
    }
  };

  const emailRegex = /^[a-zA-Z0-9._%]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+62[1-9]\d{8,11}$/;

  const isEmailValid = emailRegex.test(email_direktur);
  const isPhoneValid = phoneRegex.test(phone_direktur);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setemail_direktur(e.target.value);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Ganti semua angka di awal dengan "+62"
    if (/^\d/.test(value)) {
      value = "+62" + value.replace(/^\d+/, "");
    }

    // Pastikan hanya angka yang diizinkan
    value = value.replace(/[^0-9+]/g, "");

    setphone_direktur(value);
  };

  // Disable button jika password tidak valid atau tidak cocok
  const isButtonDisabled = email_direktur === "" || nama_direktur === "" || nama_penanggung_jawab === "" || phone_direktur == "" || !isEmailValid || !isPhoneValid;

  return (
    <>
      <div className="text-primarydark">
        <div className={`border border-gray-100 flex flex-col justify-center w-full md:w-[550px] mx-auto bg-white rounded-2xl py-10 px-8 my-13 ${showPopup ? "blur-lg" : ""}`}>
          <Link href="#" className="flex items-center mb-6 text-2xl font-semibold">
            <Image className="mr-2" src="/images/logo/logo-udin.svg" alt="logo" width={112} height={32} />
          </Link>
          <div className="my-3 text-[#181818] text-lg font-bold">Daftar</div>
          <p className="text-[#959595] text-sm">Silahkan daftar untuk mulai kelola semua transaksi dalam satu dashboard dengan mudah dan efisien.</p>

          <form className="flex flex-col my-6 text-sm" onSubmit={handleSubmit}>
            {/* NAMA DIREKTUR */}
            <label className="mb-1">Nama Direktur</label>
            <div className="relative mb-4">
              <input type="text" placeholder="Masukan Nama Lengkap" className="w-full p-4 outline-none placeholder:text-[#B7B7B7] uppercase placeholder:capitalize" value={nama_direktur} onChange={(e) => setnama_direktur(e.target.value)} />
            </div>

            {/* NAMA PENANGGUNG JAWAB */}
            <label className="mb-1">Nama Penanggung Jawab</label>
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Masukan Nama Lengkap"
                className="w-full p-4 outline-none placeholder:text-[#B7B7B7] uppercase placeholder:capitalize"
                value={nama_penanggung_jawab}
                onChange={(e) => setnama_penanggung_jawab(e.target.value)}
              />
            </div>

            {/* EMAIL DIREKTUR */}
            <label className="mb-1">Email Direktur</label>
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Masukan Email"
                className={`mb-4 outline-none placeholder:text-[#B7B7B7] p-4 w-full ${!isEmailValid && email_direktur ? "border border-red-500 rounded-2xl" : ""}`}
                value={email_direktur}
                onChange={handleEmailChange}
              />
              {!isEmailValid && email_direktur && <p className="text-red-500 -mt-3">Format email tidak valid</p>}
            </div>

            {/* NOMOR TELEPON DIREKTUR */}
            <label className="mb-1">Nomor Telepon Direktur</label>
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Masukan Nomor Telepon"
                className={`mb-4 outline-none placeholder:text-[#B7B7B7] p-4 w-full ${!isPhoneValid && phone_direktur ? "border border-red-500 rounded-2xl" : ""}`}
                value={phone_direktur}
                onChange={handlePhoneChange}
                maxLength={15}
              />
              {!isPhoneValid && phone_direktur && <p className="text-red-500 mb-4">Format nomor telepon tidak valid</p>}
            </div>

            <div className="flex gap-3 w-full mt-5">
              <Link href="/">
                <button className="border border-primary text-primary rounded-full bg-white w-[100px] md:w-[184px] py-3"> Batal </button>
              </Link>

              <button
                type="submit"
                className={`bg-primary text-white py-3 rounded-full w-full ${isButtonDisabled || isSubmitting ? "bg-slate-200 text-gray-200 cursor-not-allowed" : "hover:opacity-80"}`}
                disabled={isButtonDisabled || isSubmitting}>
                {isSubmitting ? "Mengirim..." : "Daftar Sekarang"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2  bg-opacity-40 z-50">
          <div className="bg-white p-7 md:p-14 rounded-3xl shadow-lg text-center">
            <div className="flex justify-center">
              <Succses />
            </div>

            <h2 className="text-[14px] md:text-[18px] text-[#181818] font-bold mt-4">Pengajuan Pendaftaran Berhasil</h2>
            <p className="text-gray-600 mt-2 text-[12px] md:text-base">
              Pendaftaran sedang dalam proses validasi, <br /> cek email secara berkala.
            </p>
            <Link href="/">
              <button className="mt-6 bg-primary text-white py-2 px-21 rounded-full hover:bg-red-600">Selesai</button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
