"use-client";

import { Arrow } from "@/app/auth/icons";
import { useBank } from "@/app/context/databank/store";
import React, { useState, useEffect } from "react";
import Lottie from "lottie-react";
import AnimatinSukses from "./icon/animasi-succses-udin.json";

const DataRekening = () => {
  const { dataBank } = useBank();

  // State untuk setiap input
  const [nomor_rekening, setnomor_rekening] = useState("");
  const [nama_pemilik, setnama_pemilik] = useState("");
  const [nama_bank, setnama_bank] = useState("");
  const [kantor_cabang, setkantor_cabang] = useState("");

  //
  const [maxLengthRekening, setMaxLengthRekening] = useState(0);
  const [isValidRekening, setIsValidRekening] = useState(true);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Function untuk handle perubahan nama_bank dan mengatur maxLength
  const handleBankSelect = (selectedBank: string) => {
    setnama_bank(selectedBank);

    // Close the dropdown after selection
    setIsDropdownOpen(false);

    // Reset other input fields when the bank changes
    setnomor_rekening("");
    setnama_pemilik("");
    setkantor_cabang("");

    setIsValidRekening(true);

    IsFormValid();

    // Set maxLength based on bank
    switch (selectedBank) {
      case "Bank BCA":
        setMaxLengthRekening(10);
        break;
      case "Bank Mandiri":
        setMaxLengthRekening(13);
        break;
      case "Bank BNI":
        setMaxLengthRekening(10);
        break;
      case "Bank BRI":
        setMaxLengthRekening(15);
        break;
      default:
        setMaxLengthRekening(0);
        break;
    }
  };

  const validateRekening = (value: string) => {
    let isValid = false;
    if (nama_bank === "Bank BCA" && value.length === 10) {
      isValid = true;
    } else if (nama_bank === "Bank Mandiri" && value.length === 13) {
      isValid = true;
    } else if (nama_bank === "Bank BNI" && value.length === 10) {
      isValid = true;
    } else if (nama_bank === "Bank BRI" && value.length === 15) {
      isValid = true;
    }
    setIsValidRekening(isValid);
  };

  const handleRekeningChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9+]/g, "");
    setnomor_rekening(value);
    validateRekening(value);
    IsFormValid();
  };

  // Function Validasi
  useEffect(() => {
    validateRekening(nomor_rekening);
  }, [nama_bank, nomor_rekening]);

  const IsFormValid = () => {
    return nama_bank && nama_pemilik && isValidRekening && kantor_cabang;
  };

  // Function untuk handle submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Membuat objek FormData
      const formData = new FormData();
      formData.append("nomor_rekening", nomor_rekening);
      formData.append("nama_pemilik", nama_pemilik);
      formData.append("nama_bank", nama_bank);
      formData.append("kantor_cabang", kantor_cabang);

      // Mengirim FormData ke backend
      const response = await fetch(`/api/datauser/create/dokumenRekening`, {
        method: "POST",
        body: formData, // Kirim formData
      });
      if (response.ok) {
        setShowPopup(true); // Tampilkan popup ketika sukses
      }
    } catch (error) {
      console.error("Error saat mengirim data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="container mx-auto p-4">
        <form onSubmit={handleSubmit}>
          {/* NOREK DAN PEMILIK */}
          <div className="md:flex gap-3 text-black-2">
            <div className="relative w-full">
              <label>Nama Bank</label>
              <div className="bg-[#FBFBFB] rounded-xl p-[10px] mt-2 cursor-pointer flex justify-between" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                {nama_bank || "Pilih Bank"}
                <Arrow />
              </div>
              {isDropdownOpen && (
                <div className="absolute top-full  w-full bg-white border rounded-lg shadow-lg">
                  {Array.isArray(dataBank) && dataBank.length > 0 ? (
                    dataBank.map((bank: any) => (
                      <div key={bank._id} className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => handleBankSelect(bank.nama_bank)}>
                        {bank.nama_bank}
                      </div>
                    ))
                  ) : (
                    <div className="p-2">Data bank tidak tersedia</div>
                  )}
                </div>
              )}
            </div>

            <div className="w-full flex flex-col mb-4 md:mb-0">
              <label>Nomor Rekening</label>
              <input
                type="text"
                placeholder="Masukan No Rekening"
                className={`bg-[#FBFBFB] rounded-xl p-[10px] placeholder:text-[#B7B7B7] mt-2 outline-none ${nomor_rekening && !isValidRekening ? "border-red-500 border" : ""}`}
                value={nomor_rekening}
                onChange={handleRekeningChange}
                maxLength={maxLengthRekening}
                required
              />
            </div>
          </div>

          {/* BANK DAN CABANG */}
          <div className="md:flex gap-3 text-black-2 md:mt-9">
            <div className="w-full flex flex-col mb-4 md:mb-0">
              <label>Nama Pemilik</label>
              <input
                type="text"
                placeholder="Masukan Nama Pemilik"
                className="bg-[#FBFBFB] rounded-xl p-[10px] placeholder:text-[#B7B7B7] placeholder:capitalize mt-2 outline-none uppercase"
                value={nama_pemilik}
                onChange={(e) => {
                  setnama_pemilik(e.target.value);
                }}
                required
              />
            </div>

            <div className="w-full flex flex-col mb-4 md:mb-0">
              <label>Kantor Cabang</label>
              <input
                type="text"
                placeholder="Masukan Kantor Cabang"
                className="bg-[#FBFBFB] rounded-xl p-[10px] placeholder:text-[#B7B7B7] mt-2 outline-none"
                value={kantor_cabang}
                onChange={(e) => {
                  setkantor_cabang(e.target.value);
                }}
                required
              />
            </div>
          </div>

          <div className="flex justify-end mt-10">
            <button type="submit" className={`px-12 py-2 text-white rounded-full ${IsFormValid() ? "bg-primary" : "bg-gray-400 cursor-not-allowed"}`} disabled={!IsFormValid() || isLoading}>
              {isLoading ? "Mengirim" : "Ajukan"}
            </button>
          </div>
        </form>
      </div>
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-999999">
          <div className="bg-white p-8 rounded-2xl text-center flex flex-col justify-center">
            <div className=" flex justify-center">
              <Lottie className="w-30 h-30" animationData={AnimatinSukses} loop={false} />
            </div>
            <p className="text-black-2 font-semibold text-lg">Berhasil Mengirim Data Rekening</p>
            <div className="w-full">
              <button className="mt-4 px-4 py-2 border border-primary text-primary w-full rounded-full " onClick={() => window.location.reload()}>
                Lanjut
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DataRekening;
