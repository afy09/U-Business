"use-client";
import React, { useState, useEffect } from "react";
import { IconIpwhitelist, Copy } from "./icon";
import { useProfile } from "@/app/context/header/store";

const AccsesKey = () => {
  const { dataProfile } = useProfile();
  const [password, setPassword] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60); // countdown 60 detik
  const [error, setError] = useState("");

  // Handle submit password
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(""); // Reset error message

    try {
      const formData = new FormData();
      formData.append("password", password);

      const response = await fetch(`/api/accseskey/create`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setShowPopup(false);
        setIsUnlocked(true);
        setTimeLeft(60);
      } else {
        setError("Password tidak valid"); // Tampilkan pesan error jika respons tidak oke
      }
    } catch (error) {
      console.error("Error saat mengirim data:", error);
      setError("Password tidak valid"); // Set error message in case of any errors
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!showPopup) {
      setPassword(""); // Hapus input password ketika popup ditutup
    }
  }, [showPopup]);

  const [mode, setMode] = useState("production"); // Default mode

  useEffect(() => {
    const savedMode = localStorage.getItem("mode");
    setMode(savedMode || "production");
  }, []);

  // Countdown timer untuk mengembalikan ke kondisi blur
  useEffect(() => {
    if (isUnlocked && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);

      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setIsUnlocked(false); // mengembalikan ke kondisi blur
    }
  }, [isUnlocked, timeLeft]);

  const [copyMessage, setCopyMessage] = useState("");
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopyMessage("Disalin");
    setTimeout(() => setCopyMessage(""), 2000); // Reset pesan setelah 2 detik
  };

  return (
    <>
      <div className="border border-[#E9E9E9] rounded-2xl py-4 px-6 ">
        <div className={`text-[#1A1A1A] flex justify-between text-[15px] md:text-[21px] font-semibold items-start mb-3 ${isUnlocked ? "" : "blur-sm"}`}>
          <div className="flex gap-4">
            <IconIpwhitelist />
            <div className="flex flex-col gap-2">
              <h1 className="text-[21px] text-[#646464]">Accses Key</h1>{" "}
              <p className="text-sm font-light">
                Access key ini berfungsi sebagai penghubung antara merchant dan server UDIN untuk memverifikasi <br /> transaksi pembayaran yang dilakukan melalui aplikasi atau situs web
              </p>
            </div>
          </div>

          {isUnlocked && (
            <div className="text-primary font-bold text-sm bg-[#FEEBE9] rounded-full px-2 py-1">
              {Math.floor(timeLeft / 60)}:{timeLeft % 60 < 10 ? `0${timeLeft % 60}` : timeLeft % 60}
            </div>
          )}
        </div>
        <hr />
        <div className={`mt-4 flex flex-col gap-3 ${isUnlocked ? "" : "blur-sm"}`}>
          <div className="text-base text-[#1A1A1A] flex gap-5">
            <p className="font-semibold w-40">Accses Key Bisnis</p>
            <span>:</span>
            {isUnlocked && (
              <div className="flex gap-6">
                <span className="text-[#646464]">{mode === "sandbox" ? dataProfile?.key?.key_sandbox || "Tidak tersedia" : dataProfile?.key?.key_production || "Tidak tersedia"}</span>
                <span className="cursor-pointer flex gap-1" onClick={() => handleCopy(mode === "sandbox" ? dataProfile?.key?.key_sandbox || "Tidak Tersedia" : dataProfile?.key?.key_production || "Tidak Tersedia")}>
                  <Copy />

                  {copyMessage && <span className="ml-2 -mt-2 text-[9px] text-[#646464]">{copyMessage}</span>}
                </span>
              </div>
            )}
            {isUnlocked === false && <span className="text-[#646464]">Ngapain ? ......</span>}
          </div>

          <div className="text-base text-[#1A1A1A] flex gap-5">
            <p className="font-semibold w-40">Nama Proyek</p>
            <span>:</span>
            {isUnlocked && <span className="text-[#646464] uppercase">{dataProfile?.nama_aplikasi}</span>}
            {isUnlocked === false && <span className="text-[#646464]">Ngapain ? ......</span>}
          </div>

          <div className="text-base text-[#1A1A1A] flex gap-5">
            <p className="font-semibold w-40">ID Proyek</p>
            <span>:</span>
            {isUnlocked && <span className="text-[#646464]">{dataProfile?.kode_perusahaan}</span>}
            {isUnlocked === false && <span className="text-[#646464]">Ngapain ? ......</span>}
          </div>
        </div>
        <div className="flex justify-end">
          {!isUnlocked && (
            <button onClick={() => setShowPopup(true)} className={`text-[14px] py-2 px-9 bg-primary text-white rounded-full z-999999 `}>
              Buka accses key
            </button>
          )}
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black-2 bg-opacity-80 flex items-center justify-center z-999999">
          <div className="bg-white p-13 rounded-2xl text-center flex flex-col justify-center ms-64">
            <p className="text-[#181818] font-semibold text-[20px] mb-2">Masukkan Kata Sandi</p>
            <p className="text-[#646464] text-sm">
              Untuk membuka access key diperlukan untuk <br />
              memasukkan Kata Sandi terlebih dahulu
            </p>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col mt-6 mb-4">
                <label className="mb-2 text-start">
                  Kata Sandi <span className="text-red-600">*</span>
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  className="p-3 bg-[#FBFBFB] text-[#B7B7B7] outline-none rounded-xl"
                  placeholder="Masukkan Kata Sandi"
                />
              </div>

              {error && <p className="text-red-600 my-2 text-start">{error}</p>}

              <div className="flex gap-2 mt-7">
                <div className="w-[124px]">
                  <button className="mt-4 px-4 py-2 border border-primary text-primary w-full rounded-full " onClick={() => setShowPopup(false)}>
                    Batal
                  </button>
                </div>

                <div className="w-[350px]">
                  <button type="submit" className={`mt-4 px-13 py-2 w-full rounded-full ${password ? "bg-primary text-white" : "bg-gray-100 text-white cursor-not-allowed"}`} disabled={!password}>
                    {isLoading ? "......" : "Buka"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AccsesKey;
