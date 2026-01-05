"use client"; // Ensures this component is client-side

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import SignUpPassword from "./pageTwo";
import "../signin/style.css";
import { Cloudfile, Pdficon, Imgicon, Arrow } from "../icons/index";
import { LoadingSpinner } from "@/components/Datas/icon/icon";

interface Category {
  _id: string;
  nama_kategori: string;
  __v: number;
}

const SignIn: React.FC = () => {
  const [nama_perusahaan, Setnama_perusahaan] = useState<string>("");
  const [nama_aplikasi, setnama_aplikasi] = useState<string>("");
  const [email_perusahaan, setemail_perusahaan] = useState<string>("");
  const [phone_perusahaan, setphone_perusahaan] = useState<string>("");
  const [id_kategori_perusahaan, setid_kategori_perusahaan] = useState<string>("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [link_aplikasi, setlink_aplikasi] = useState<string>("");
  const [file_npwp_perusahaan, setfile_npwp_perusahaan] = useState<File | null>(null);
  const [file_logo_aplikasi, setfile_logo_aplikasi] = useState<File | null>(null);
  const [alamat, setalamat] = useState<string>("");

  // ANIMATION UPLOAD
  const [uploadProgressNpwp, setUploadProgressNpwp] = useState<number>(0);
  const [isUploadingNpwp, setIsUploadingNpwp] = useState(false);
  const [uploadProgressLogo, setUploadProgressLogo] = useState<number>(0);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false); // Untuk kontrol tampilan form password

  const emailRegex = /^[a-zA-Z0-9._%]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+62[1-9]\d{8,11}$/;

  const [dropdownOpen, setDropdownOpen] = useState(false);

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
  const isButtonDisabled = nama_perusahaan === "" || nama_aplikasi === "" || file_npwp_perusahaan === null || !isEmailValid || !isPhoneValid || id_kategori_perusahaan === "" || link_aplikasi === "" || alamat === "";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true); // Tampilkan komponen SignUpPassword setelah submit
  };

  const handleFileChangeNpwp = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setFile(file);
      uploadFileNpwp(file);
    }
  };

  const uploadFileNpwp = (file: File) => {
    setIsUploadingNpwp(true);
    const fakeUpload = setInterval(() => {
      setUploadProgressNpwp((prev) => {
        if (prev >= 100) {
          clearInterval(fakeUpload);
          setIsUploadingNpwp(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleFileChangeLogo = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setFile(file);
      uploadFileLogo(file);
    }
  };

  const uploadFileLogo = (file: File) => {
    setIsUploadingLogo(true);
    const fakeUpload = setInterval(() => {
      setUploadProgressLogo((prev) => {
        if (prev >= 100) {
          clearInterval(fakeUpload);
          setIsUploadingLogo(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/kategori/perusahaan`);
        setCategories(response.data.datas);
      } catch (error) {
        console.error("Error fetching categories", error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <>
      {!isSubmitted ? (
        <section className="">
          <div className="text-primarydark">
            <div className="border border-gray-100 flex flex-col justify-center w-full md:w-[700px] mx-auto bg-white rounded-2xl py-10 px-8 my-13">
              <div className="flex items-center mb-6 text-2xl font-semibold">
                <Image className="mr-2" src="/images/logo/logo-udin.svg" alt="logo" width={112} height={32} />
              </div>
              <div className="my-3 text-[#181818] text-lg font-bold">Daftar</div>
              <p className="text-[#959595] text-sm">Silhakan daftar untuk mulai kelola semua transaksi dalam satu dashboard dengan mudah dan efisien.</p>
              <form onSubmit={handleSubmit} className="flex flex-col my-6 text-sm">
                {/* NAMA PERUSAHAAN DAN NAMA PROYEK */}
                <div className="md:flex justify-between gap-3 ">
                  <div className="w-full flex flex-col">
                    <label htmlFor="namaPerusahaan" className="mb-1">
                      Nama Perusahaan
                    </label>
                    <input
                      id="namaPerusahaan"
                      type="text"
                      placeholder="Masukan Nama Perusahaan"
                      className=" mb-4 outline-none placeholder:text-[#B7B7B7] placeholder:capitalize p-4 uppercase"
                      value={nama_perusahaan}
                      onChange={(e) => Setnama_perusahaan(e.target.value)}
                    />
                  </div>

                  <div className="w-full flex flex-col">
                    <label htmlFor="namaPerusahaan" className="mb-1">
                      Nama Proyek
                    </label>
                    <input
                      id="namaPerusahaan"
                      type="text"
                      placeholder="Masukan Nama Proyek"
                      className=" mb-4 outline-none placeholder:text-[#B7B7B7] placeholder:capitalize p-4 uppercase"
                      value={nama_aplikasi}
                      onChange={(e) => setnama_aplikasi(e.target.value)}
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
                      className={`mb-4 outline-none placeholder:text-[#B7B7B7] p-4 ${!isEmailValid && email_perusahaan ? "border border-red-500 rounded-2xl" : ""}`}
                      value={email_perusahaan}
                      onChange={handleEmailChange}
                    />
                    {!isEmailValid && email_perusahaan && <p className="text-red-500 -mt-3">Format email tidak valid</p>}
                  </div>

                  <div className="flex flex-col w-full">
                    <label htmlFor="noTlpn" className="mb-1">
                      Nomor Telepon Perusahaan
                    </label>
                    <input
                      id="noTlpn"
                      type="text"
                      placeholder="Masukan No Telepon"
                      className={`outline-none placeholder:text-[#B7B7B7] p-4 ${!isPhoneValid && phone_perusahaan ? "border border-red-500 rounded-2xl" : ""}`}
                      value={phone_perusahaan}
                      onChange={handlePhoneChange}
                      maxLength={15}
                    />
                    {!isPhoneValid && phone_perusahaan && <p className="text-red-500 mb-4">Format nomor telepon tidak valid</p>}
                  </div>
                </div>

                {/* KATEGORI PERUSAHAAN DAN LINK WEB*/}
                <div className="md:flex justify-between gap-3">
                  <div className="relative w-full">
                    <label htmlFor="kategori" className="mb-1">
                      Kategori Perusahaan
                    </label>
                    <div className="mb-4 outline-none placeholder:text-[#B7B7B7] p-4  bg-white rounded cursor-pointer flex justify-between items-center" onClick={() => setDropdownOpen(!dropdownOpen)}>
                      <span className="w-[220px] truncate">{id_kategori_perusahaan ? categories.find((category) => category._id === id_kategori_perusahaan)?.nama_kategori || "Pilih Kategori Usaha" : "Pilih Kategori Usaha"}</span>
                      <Arrow className={`transition-transform ${dropdownOpen ? "rotate-180" : "rotate-0"}`} /> {/* Rotate Arrow */}
                    </div>

                    {dropdownOpen && (
                      <ul className="absolute top-full left-0 mt-2 w-full lg:w-[800px] bg-white border border-gray-300 rounded shadow-md max-h-90 overflow-y-auto z-10">
                        {categories.map((category: Category, index: number) => (
                          <li
                            key={category._id}
                            onClick={() => {
                              setid_kategori_perusahaan(category._id);
                              setDropdownOpen(false);
                            }}
                            className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                            {category.nama_kategori}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-col w-full">
                    <label className="mb-1">Link Web Atau Playstore</label>
                    <input
                      type="text"
                      placeholder="https://"
                      className={`outline-none placeholder:text-[#B7B7B7] p-4 ${!isPhoneValid && phone_perusahaan ? "border-red-500" : ""}`}
                      value={link_aplikasi}
                      onChange={(e) => {
                        const value = e.target.value;
                        // Pastikan selalu ada 'https://' di depan
                        if (!value.startsWith("https://")) {
                          setlink_aplikasi("https://" + value.replace(/^https?:\/\//, "")); // Mengganti jika user memasukkan 'http://' atau input kosong
                        } else {
                          setlink_aplikasi(value);
                        }
                      }}
                    />
                  </div>
                </div>

                {/*  LOGO APLIKASI*/}
                <div className="md:flex gap-3 justify-between text-start">
                  {/* logo */}
                  <div className="w-full">
                    <label className="block text-gray-700">Unggah Logo Aplikasi</label>
                    <label className="flex items-center justify-center w-full mt-1 p-[10px] border-[1.5px] border-dashed border-primary rounded-2xl cursor-pointer">
                      <span className="ml-2 text-gray-500">
                        {isUploadingLogo ? (
                          <div className="flex items-center">
                            <LoadingSpinner />
                            <span>{uploadProgressLogo}% File sedang diunggah</span>
                          </div>
                        ) : (
                          <div className="flex gap-2 items-center -z-10 ">
                            <Cloudfile />
                            <span> Pilih file untuk diunggah</span>
                          </div>
                        )}
                      </span>
                      <input type="file" accept="image/jpeg,image/gif,image/png,application/pdf,image/x-eps" onChange={(e) => handleFileChangeLogo(e, setfile_logo_aplikasi)} id="file-upload-img" className="hidden" />
                    </label>
                    <p className="text-[#A6A7A8] text-[10px] mt-1">*Catatan: silahkan lakukan unggah Gambar, Max 10 MB</p>
                    {file_logo_aplikasi && !isUploadingLogo && (
                      <div className="-mt-[75px] lg:-mt-[75px] flex items-center justify-between md:justify-center  w-full bg-white p-[8px] border-[1.5px] border-dashed border-primary rounded-2xl z-10 mb-6">
                        <div className="flex gap-2 items-center bg-white py-2 px-1 w-full">
                          <Imgicon />
                          <p className="text-gray-700 text-sm w-[100px] md:w-[120px]  xl:w-[200px] truncate">{file_logo_aplikasi.name}</p>
                        </div>
                        <button
                          className="text-white bg-primary py-1 px-4 rounded-xl text-[10px]"
                          onClick={() => {
                            // Reset file uploaded
                            setfile_logo_aplikasi(null);
                            // Clear the input value to allow re-uploading the same file
                            const fileInputImg = document.getElementById("file-upload-img") as HTMLInputElement;
                            if (fileInputImg) {
                              fileInputImg.value = ""; // Reset input value
                            }
                          }}>
                          Ganti
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="w-full">
                    <label className="block text-gray-700">Unggah NPWP</label>
                    <label className="flex items-center justify-center w-full mt-1 p-[10px] border-[1.5px] border-dashed border-primary rounded-2xl cursor-pointer">
                      <span className="ml-2 text-gray-500">
                        {isUploadingNpwp ? (
                          <div className="flex items-center">
                            <LoadingSpinner />
                            <span>{uploadProgressNpwp}% File sedang diunggah</span>
                          </div>
                        ) : (
                          <div className="flex gap-2 items-center -z-10 ">
                            <Cloudfile />
                            <span> Pilih file untuk diunggah</span>
                          </div>
                        )}
                      </span>
                      <input type="file" accept=".pdf" onChange={(e) => handleFileChangeNpwp(e, setfile_npwp_perusahaan)} id="file-upload" className="hidden" />
                    </label>
                    <p className="text-[#A6A7A8] text-[10px] mt-1">*Catatan: silahkan lakukan unggah File PDF, Max 10 MB</p>
                    {file_npwp_perusahaan && !isUploadingNpwp && (
                      <div className="-mt-[75px] lg:-mt-[75px] flex items-center justify-between md:justify-center  w-full bg-white p-[8px] border-[1.5px] border-dashed border-primary rounded-2xl z-10 mb-6">
                        <div className="flex gap-2 items-center bg-white py-2 px-1 w-full">
                          <Pdficon />
                          <p className="text-gray-700 text-sm w-[100px] md:w-[120px]  xl:w-[200px] truncate">{file_npwp_perusahaan.name}</p>
                        </div>
                        <button
                          className="text-white bg-primary py-1 px-4 rounded-xl text-[10px]"
                          onClick={() => {
                            // Reset file uploaded
                            setfile_npwp_perusahaan(null);
                            // Clear the input value to allow re-uploading the same file
                            const fileInput = document.getElementById("file-upload") as HTMLInputElement;
                            if (fileInput) {
                              fileInput.value = ""; // Reset input value
                            }
                          }}>
                          Ganti
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* ALAMAT*/}
                <div className="flex justify-between gap-3">
                  <div className="flex flex-col w-full mb-4">
                    <label htmlFor="email" className="mb-1">
                      Alamat
                    </label>
                    <textarea placeholder="Masukan Alamat" className={`mb-4 outline-none placeholder:text-[#B7B7B7] p-4 `} value={alamat} onChange={(e) => setalamat(e.target.value)} />
                  </div>
                </div>

                <div className="flex gap-3 w-full mt-5">
                  <Link href="/">
                    <button className="border border-primary text-primary rounded-full bg-white w-[100px] md:w-[184px] py-3"> Batal </button>
                  </Link>

                  <button type="submit" className={`bg-primary text-white py-3 rounded-full w-full ${isButtonDisabled ? "bg-slate-100 text-gray-200 cursor-not-allowed" : "hover:opacity-80"}`} disabled={isButtonDisabled}>
                    Selanjutnya
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      ) : (
        // Setelah form dikirim, tampilkan komponen SignUpPassword dengan mengoper data
        <SignUpPassword
          nama_perusahaan={nama_perusahaan}
          nama_aplikasi={nama_aplikasi}
          email_perusahaan={email_perusahaan}
          phone_perusahaan={phone_perusahaan}
          id_kategori_perusahaan={id_kategori_perusahaan}
          link_aplikasi={link_aplikasi}
          file_npwp_perusahaan={file_npwp_perusahaan}
          file_logo_aplikasi={file_logo_aplikasi}
          alamat={alamat}
        />
      )}
    </>
  );
};

export default SignIn;
