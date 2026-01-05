"use client";

import React, { useState, useRef } from "react";
import { Cloudfile, Pdficon } from "@/app/auth/icons";
import { LoadingSpinner } from "./icon/icon";
import Lottie from "lottie-react";
import AnimatinSukses from "./icon/animasi-succses-udin.json";

const DataDokumen = () => {
  const [nomor_identitas_direktur, setnomor_identitas_direktur] = useState("");
  const [no_npwp_direktur, setno_npwp_direktur] = useState("");
  const [no_akta_perusahaan, setno_akta_perusahaan] = useState("");
  const [nib_perusahaan, setnib_perusahaan] = useState("");
  const [no_identitas_pic, setno_identitas_pic] = useState("");
  const [no_npwp_pic, setno_npwp_pic] = useState("");
  const [file_kartu_identitas_direktur, setfile_kartu_identitas_direktur] = useState<File | null>(null);
  const [file_npwp_direktur, setfile_npwp_direktur] = useState<File | null>(null);
  const [file_akta_perusahaan, setfile_akta_perusahaan] = useState<File | null>(null);
  const [file_kartu_identitas_pic, setfile_kartu_identitas_pic] = useState<File | null>(null);
  const [file_npwp_pic, setfile_npwp_pic] = useState<File | null>(null);
  const [file_nib_perusahaan, setfile_nib_perusahaan] = useState<File | null>(null);

  // ANIMATION UPLOAD
  const [uploadProgressKtp, setUploadProgressKtp] = useState<number>(0);
  const [isUploadingKtp, setIsUploadingKtp] = useState(false);
  const [uploadProgressNpwp, setUploadProgressNpwp] = useState<number>(0);
  const [isUploadingNpwp, setIsUploadingNpwp] = useState(false);
  const [uploadProgressKtpPic, setUploadProgressKtpPic] = useState<number>(0);
  const [isUploadingKtpPic, setIsUploadingKtpPic] = useState(false);
  const [uploadProgressNpwpPic, setUploadProgressNpwpPic] = useState<number>(0);
  const [isUploadingNpwpPic, setIsUploadingNpwpPic] = useState(false);
  const [uploadProgressAkta, setUploadProgressAkta] = useState<number>(0);
  const [isUploadingAkta, setIsUploadingAkta] = useState(false);
  const [uploadProgressNib, setUploadProgressNib] = useState<number>(0);
  const [isUploadingNib, setIsUploadingNib] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // RESET FILE
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleFileReset = () => {
    setfile_nib_perusahaan(null); // Reset state
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Reset input file
    }
  };

  const fileInputRefKtp = useRef<HTMLInputElement>(null);
  const handleFileResetKtp = () => {
    setfile_kartu_identitas_direktur(null); // Reset state
    if (fileInputRefKtp.current) {
      fileInputRefKtp.current.value = ""; // Reset input file
    }
  };

  const fileInputRefNpwp = useRef<HTMLInputElement>(null);
  const handleFileResetNpwp = () => {
    setfile_npwp_direktur(null); // Reset state
    if (fileInputRefNpwp.current) {
      fileInputRefNpwp.current.value = ""; // Reset input file
    }
  };

  const fileInputRefKtpPg = useRef<HTMLInputElement>(null);
  const handleFileResetKtpPg = () => {
    setfile_kartu_identitas_pic(null); // Reset state
    if (fileInputRefKtpPg.current) {
      fileInputRefKtpPg.current.value = ""; // Reset input file
    }
  };

  const fileInputRefNpwpPg = useRef<HTMLInputElement>(null);
  const handleFileResetNpwpPg = () => {
    setfile_npwp_pic(null); // Reset state
    if (fileInputRefNpwpPg.current) {
      fileInputRefNpwpPg.current.value = ""; // Reset input file
    }
  };

  const fileInputRefAkta = useRef<HTMLInputElement>(null);
  const handleFileResetAkta = () => {
    setfile_akta_perusahaan(null); // Reset state
    if (fileInputRefAkta.current) {
      fileInputRefAkta.current.value = ""; // Reset input file
    }
  };

  const isFormValid = () => {
    const areFilesUploaded = file_kartu_identitas_direktur && file_kartu_identitas_pic && file_npwp_direktur && file_npwp_pic && file_akta_perusahaan && file_nib_perusahaan;

    return (
      nomor_identitas_direktur.length === 16 &&
      (no_npwp_direktur.length === 15 || no_npwp_direktur.length === 16) &&
      no_identitas_pic.length === 16 &&
      (no_npwp_pic.length === 15 || no_npwp_pic.length === 16) &&
      no_akta_perusahaan.length <= 3 &&
      nib_perusahaan.length === 13 &&
      areFilesUploaded // Pastikan semua file telah diupload
    );
  };

  const handleFileChangeKtp = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setFile(file);
      uploadFileKtp(file);
    }
  };

  const uploadFileKtp = (file: File) => {
    setIsUploadingKtp(true);
    const fakeUpload = setInterval(() => {
      setUploadProgressKtp((prev) => {
        if (prev >= 100) {
          clearInterval(fakeUpload);
          setIsUploadingKtp(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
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

  const handleFileChangeKtpPic = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setFile(file);
      uploadFileKtpPic(file);
    }
  };

  const uploadFileKtpPic = (file: File) => {
    setIsUploadingKtpPic(true);
    const fakeUpload = setInterval(() => {
      setUploadProgressKtpPic((prev) => {
        if (prev >= 100) {
          clearInterval(fakeUpload);
          setIsUploadingKtpPic(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleFileChangeNpwpPic = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setFile(file);
      uploadFileNpwpPic(file);
    }
  };

  const uploadFileNpwpPic = (file: File) => {
    setIsUploadingNpwpPic(true);
    const fakeUpload = setInterval(() => {
      setUploadProgressNpwpPic((prev) => {
        if (prev >= 100) {
          clearInterval(fakeUpload);
          setIsUploadingNpwpPic(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleFileChangeAkta = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setFile(file);
      uploadFileAkta(file);
    }
  };

  const uploadFileAkta = (file: File) => {
    setIsUploadingAkta(true);
    const fakeUpload = setInterval(() => {
      setUploadProgressAkta((prev) => {
        if (prev >= 100) {
          clearInterval(fakeUpload);
          setIsUploadingAkta(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleFileChangeNib = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setFile(file);
      uploadFileNib(file);
    }
  };

  const uploadFileNib = (file: File) => {
    setIsUploadingNib(true);
    const fakeUpload = setInterval(() => {
      setUploadProgressNib((prev) => {
        if (prev >= 100) {
          clearInterval(fakeUpload);
          setIsUploadingNib(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const formData = new FormData();

      // Append string fields
      formData.append("nomor_identitas_direktur", nomor_identitas_direktur);
      formData.append("no_npwp_direktur", no_npwp_direktur);
      formData.append("no_identitas_pic", no_identitas_pic);
      formData.append("no_npwp_pic", no_npwp_pic);
      formData.append("no_akta_perusahaan", no_akta_perusahaan);
      formData.append("nib_perusahaan", nib_perusahaan);

      // Append file fields if they exist
      if (file_kartu_identitas_direktur) {
        formData.append("file_kartu_identitas_direktur", file_kartu_identitas_direktur);
      }
      if (file_npwp_direktur) {
        formData.append("file_npwp_direktur", file_npwp_direktur);
      }
      if (file_kartu_identitas_pic) {
        formData.append("file_kartu_identitas_pic", file_kartu_identitas_pic);
      }
      if (file_npwp_pic) {
        formData.append("file_npwp_pic", file_npwp_pic);
      }
      if (file_akta_perusahaan) {
        formData.append("file_akta_perusahaan", file_akta_perusahaan);
      }
      if (file_nib_perusahaan) {
        formData.append("file_nib_perusahaan", file_nib_perusahaan);
      }

      const response = await fetch(`/api/datauser/create/dokumenperusahaan`, {
        method: "POST",
        body: formData, // Kirim formData
      });
      if (response.ok) {
        setShowPopup(true); // Tampilkan popup ketika sukses
      }
    } catch (error) {
      console.error("Error uploading legal document:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="container mx-auto p-4">
        <form onSubmit={handleSubmit}>
          {/* NO KTP AND FILE KTP */}
          <div className="md:flex gap-3 text-black-2">
            <div className="w-full flex flex-col">
              <label>Nomor Identitas Pimpinan/Direktur</label>
              <input
                type="text"
                value={nomor_identitas_direktur.replace(/[^0-9+]/g, "")}
                onChange={(e) => setnomor_identitas_direktur(e.target.value)}
                maxLength={16}
                placeholder="Masukkan Nomor Identitas Pimpinan/Direktur "
                className={`bg-[#FBFBFB] rounded-xl p-[10px] placeholder:text-[#B7B7B7] mt-2 outline-none ${nomor_identitas_direktur && nomor_identitas_direktur.length < 16 ? "border border-red-500" : ""}`}
              />
            </div>

            {/* UNGGAH FILE KTP*/}
            <div className="mb-4 flex gap-10 justify-between text-start w-full">
              <div className="w-full">
                <label className="block text-gray-700">Unggah Identitas Pimpinan/Direktur</label>
                <label className="flex items-center justify-start w-full mt-1 p-[10px] border-[1.5px] border-dashed border-primary rounded-2xl cursor-pointer">
                  <span className="ml-2 text-gray-500">
                    {isUploadingKtp ? (
                      <div className="flex items-center">
                        <LoadingSpinner />
                        <span>{uploadProgressKtp}% File sedang diunggah</span>
                        <button className="ml-2 text-red-600" onClick={() => setfile_kartu_identitas_direktur(null)}>
                          ✖
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-center -z-10 ">
                        <Cloudfile />
                        <span> Pilih file untuk diunggah</span>
                      </div>
                    )}
                  </span>
                  <input ref={fileInputRefKtp} type="file" accept=".pdf" onChange={(e) => handleFileChangeKtp(e, setfile_kartu_identitas_direktur)} id="file-upload" className="hidden" />
                </label>
                <p className="text-[#A6A7A8] text-[8px]  lg:text-[12px] xl:text-sm mt-1">*Catatan: silahkan lakukan unggah File PDF, Max 10 MB</p>
                {file_kartu_identitas_direktur && !isUploadingKtp && (
                  <div className="-mt-[78px] flex items-center justify-between w-full bg-white p-[8px] border-[1.5px] border-dashed border-primary rounded-2xl z-10 mb-6">
                    <div className="flex gap-2 items-center bg-white py-2 px-1">
                      <Pdficon />
                      <p className="text-gray-700 text-sm xl:w-[200px] lg:w-[120px] truncate">{file_kartu_identitas_direktur.name}</p>
                    </div>
                    <button className=" text-white  bg-primary py-1 px-3 rounded-xl text-[11px]" onClick={handleFileResetKtp}>
                      Ganti
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* NPWP DIREKTUR */}
          <div className="md:flex gap-3 text-black-2 ">
            <div className="w-full flex flex-col">
              <label>NPWP Pimpinan/Direktur</label>
              <input
                type="text"
                value={no_npwp_direktur.replace(/[^0-9+]/g, "")}
                onChange={(e) => setno_npwp_direktur(e.target.value)}
                maxLength={16}
                placeholder="Masukkan NPWP Pimpinan/Direktur"
                className={`bg-[#FBFBFB] rounded-xl p-[10px] placeholder:text-[#B7B7B7] mt-2 outline-none ${no_npwp_direktur && no_npwp_direktur.length < 15 ? "border border-red-500" : ""}`}
              />
            </div>

            {/* UNGGAH FILE NPWP*/}
            <div className="mb-4 flex gap-10 justify-between text-start w-full">
              <div className="w-full">
                <label className="block text-gray-700">Unggah NPWP Pimpinan/Direktur</label>
                <label className="flex items-center justify-start w-full mt-1 p-[10px] border-[1.5px] border-dashed border-primary rounded-2xl cursor-pointer">
                  <span className="ml-2 text-gray-500">
                    {isUploadingNpwp ? (
                      <div className="flex items-center">
                        <LoadingSpinner />
                        <span>{uploadProgressNpwp}% File sedang diunggah</span>
                        <button className="ml-2 text-red-600" onClick={() => setfile_npwp_direktur(null)}>
                          ✖
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-center -z-10 ">
                        <Cloudfile />
                        <span> Pilih file untuk diunggah</span>
                      </div>
                    )}
                  </span>
                  <input ref={fileInputRefNpwp} type="file" accept=".pdf" onChange={(e) => handleFileChangeNpwp(e, setfile_npwp_direktur)} id="file-upload" className="hidden" />
                </label>
                <p className="text-[#A6A7A8] text-[8px] lg:text-[12px] xl:text-sm mt-1">*Catatan: silahkan lakukan unggah File PDF, Max 10 MB</p>
                {file_npwp_direktur && !isUploadingNpwp && (
                  <div className="-mt-[78px] flex items-center justify-between w-full bg-white p-[8px] border-[1.5px] border-dashed border-primary rounded-2xl z-10 mb-6">
                    <div className="flex gap-2 items-center bg-white py-2 px-1">
                      <Pdficon />
                      <p className="text-gray-700 text-sm xl:w-[200px] lg:w-[120px] truncate">{file_npwp_direktur.name}</p>
                    </div>
                    <button className=" text-white  bg-primary py-1 px-3 rounded-xl text-[11px]" onClick={handleFileResetNpwp}>
                      Ganti
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* NO KTP PIC AND FILE KTP PIC */}
          <div className="md:flex gap-3 text-black-2">
            <div className="w-full flex flex-col">
              <label>Nomor Identitas Penaggung Jawab</label>
              <input
                type="text"
                value={no_identitas_pic.replace(/[^0-9+]/g, "")}
                onChange={(e) => setno_identitas_pic(e.target.value)}
                maxLength={16}
                placeholder="Masukkan Nomor Identitas Penaggung Jawab"
                className={`bg-[#FBFBFB] rounded-xl p-[10px] placeholder:text-[#B7B7B7] mt-2 outline-none ${no_identitas_pic && no_identitas_pic.length < 16 ? "border border-red-500" : ""}`}
              />
            </div>

            {/* UNGGAH FILE KTP*/}
            <div className="mb-4 flex gap-10 justify-between text-start w-full">
              <div className="w-full">
                <label className="block text-gray-700">Unggah Identitas Penanggung Jawab </label>
                <label className="flex items-center justify-start w-full mt-1 p-[10px] border-[1.5px] border-dashed border-primary rounded-2xl cursor-pointer">
                  <span className="ml-2 text-gray-500">
                    {isUploadingKtpPic ? (
                      <div className="flex items-center">
                        <LoadingSpinner />
                        <span>{uploadProgressKtpPic}% File sedang diunggah</span>
                        <button className="ml-2 text-red-600" onClick={() => setfile_kartu_identitas_pic(null)}>
                          ✖
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-center -z-10 ">
                        <Cloudfile />
                        <span> Pilih file untuk diunggah</span>
                      </div>
                    )}
                  </span>
                  <input ref={fileInputRefKtpPg} type="file" accept=".pdf" onChange={(e) => handleFileChangeKtpPic(e, setfile_kartu_identitas_pic)} id="file-upload" className="hidden" />
                </label>
                <p className="text-[#A6A7A8] text-[8px]  lg:text-[12px] xl:text-sm mt-1">*Catatan: silahkan lakukan unggah File PDF, Max 10 MB</p>
                {file_kartu_identitas_pic && !isUploadingKtpPic && (
                  <div className="-mt-[78px] flex items-center justify-between w-full bg-white p-[8px] border-[1.5px] border-dashed border-primary rounded-2xl z-10 mb-6">
                    <div className="flex gap-2 items-center bg-white py-2 px-1">
                      <Pdficon />
                      <p className="text-gray-700 text-sm xl:w-[200px] lg:w-[120px] truncate">{file_kartu_identitas_pic.name}</p>
                    </div>
                    <button className=" text-white  bg-primary py-1 px-3 rounded-xl text-[11px]" onClick={handleFileResetKtpPg}>
                      Ganti
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* NPWP PG */}
          <div className="md:flex gap-3 text-black-2 ">
            <div className="w-full flex flex-col">
              <label>NPWP Penanggung Jawab</label>
              <input
                type="text"
                value={no_npwp_pic.replace(/[^0-9+]/g, "")}
                onChange={(e) => setno_npwp_pic(e.target.value)}
                maxLength={16}
                placeholder="Masukkan NPWP Penaggung Jawab"
                className={`bg-[#FBFBFB] rounded-xl p-[10px] placeholder:text-[#B7B7B7] mt-2 outline-none ${no_npwp_pic && no_npwp_pic.length < 15 ? "border border-red-500" : ""}`}
              />
            </div>

            {/* UNGGAH FILE NPWP*/}
            <div className="mb-4 flex gap-10 justify-between text-start w-full">
              <div className="w-full">
                <label className="block text-gray-700">Unggah NPWP Penanggung Jawab</label>
                <label className="flex items-center justify-start w-full mt-1 p-[10px] border-[1.5px] border-dashed border-primary rounded-2xl cursor-pointer">
                  <span className="ml-2 text-gray-500">
                    {isUploadingNpwpPic ? (
                      <div className="flex items-center">
                        <LoadingSpinner />
                        <span>{uploadProgressNpwpPic}% File sedang diunggah</span>
                        <button className="ml-2 text-red-600" onClick={() => setfile_npwp_pic(null)}>
                          ✖
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-center -z-10 ">
                        <Cloudfile />
                        <span> Pilih file untuk diunggah</span>
                      </div>
                    )}
                  </span>
                  <input ref={fileInputRefNpwpPg} type="file" accept=".pdf" onChange={(e) => handleFileChangeNpwpPic(e, setfile_npwp_pic)} id="file-upload" className="hidden" />
                </label>
                <p className="text-[#A6A7A8] text-[8px] lg:text-[12px] xl:text-sm mt-1">*Catatan: silahkan lakukan unggah File PDF, Max 10 MB</p>
                {file_npwp_pic && !isUploadingNpwpPic && (
                  <div className="-mt-[78px] flex items-center justify-between w-full bg-white p-[8px] border-[1.5px] border-dashed border-primary rounded-2xl z-10 mb-6">
                    <div className="flex gap-2 items-center bg-white py-2 px-1">
                      <Pdficon />
                      <p className="text-gray-700 text-sm xl:w-[200px] lg:w-[120px] truncate">{file_npwp_pic.name}</p>
                    </div>
                    <button className=" text-white  bg-primary py-1 px-3 rounded-xl text-[11px]" onClick={handleFileResetNpwpPg}>
                      Ganti
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* NO AKTA PERUSAHAAN */}
          <div className="md:flex gap-3 text-black-2">
            <div className="w-full flex flex-col">
              <label>Nomor Akta Perusahaan</label>
              <input
                type="text"
                value={no_akta_perusahaan.replace(/[^0-9+]/g, "")}
                onChange={(e) => setno_akta_perusahaan(e.target.value)}
                maxLength={3}
                placeholder="Masukkan Nomor Akta"
                className="bg-[#FBFBFB] rounded-xl p-[10px] placeholder:text-[#B7B7B7] mt-2 outline-none"
              />
            </div>

            {/* UNGGAH FILE AKTA*/}
            <div className="mb-4 flex gap-10 justify-between text-start w-full">
              <div className="w-full">
                <label className="block text-gray-700">Unggah Akta Perusahaan</label>
                <label className="flex items-center justify-start w-full mt-1 p-[10px] border-[1.5px] border-dashed border-primary rounded-2xl cursor-pointer">
                  <span className="ml-2 text-gray-500">
                    {isUploadingAkta ? (
                      <div className="flex items-center">
                        <LoadingSpinner />
                        <span>{uploadProgressAkta}% File sedang diunggah</span>
                        <button className="ml-2 text-red-600" onClick={() => setfile_akta_perusahaan(null)}>
                          ✖
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-center -z-10 ">
                        <Cloudfile />
                        <span> Pilih file untuk diunggah</span>
                      </div>
                    )}
                  </span>
                  <input ref={fileInputRefAkta} type="file" accept=".pdf" onChange={(e) => handleFileChangeAkta(e, setfile_akta_perusahaan)} id="file-upload" className="hidden" />
                </label>
                <p className="text-[#A6A7A8] text-[8px]  lg:text-[12px] xl:text-sm mt-1">*Catatan: silahkan lakukan unggah File PDF, Max 10 MB</p>
                {file_akta_perusahaan && !isUploadingAkta && (
                  <div className="-mt-[78px] flex items-center justify-between w-full bg-white p-[8px] border-[1.5px] border-dashed border-primary rounded-2xl z-10 mb-6">
                    <div className="flex gap-2 items-center bg-white py-2 px-1">
                      <Pdficon />
                      <p className="text-gray-700 text-sm xl:w-[200px] lg:w-[120px] truncate">{file_akta_perusahaan.name}</p>
                    </div>
                    <button className=" text-white  bg-primary py-1 px-3 rounded-xl text-[11px]" onClick={handleFileResetAkta}>
                      Ganti
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* NIB PERUSAHAAN */}
          <div className="md:flex gap-3 text-black-2">
            <div className="w-full flex flex-col">
              <label>NIB Perusahaan</label>
              <input
                type="text"
                value={nib_perusahaan.replace(/[^0-9+]/g, "")}
                onChange={(e) => setnib_perusahaan(e.target.value)}
                maxLength={13}
                placeholder="Masukkan NIB"
                className={`bg-[#FBFBFB] rounded-xl p-[10px] placeholder:text-[#B7B7B7] mt-2 outline-none ${nib_perusahaan && nib_perusahaan.length < 13 ? "border border-red-500" : ""}`}
              />
            </div>

            {/* UNGGAH FILE NIB*/}
            <div className="mb-4 flex gap-10 justify-between text-start w-full">
              <div className="w-full">
                <label className="block text-gray-700">Unggah File NIB</label>
                <label className="flex items-center justify-start w-full mt-1 p-[10px] border-[1.5px] border-dashed border-primary rounded-2xl cursor-pointer">
                  <span className="ml-2 text-gray-500">
                    {isUploadingNib ? (
                      <div className="flex items-center">
                        <LoadingSpinner />
                        <span>{uploadProgressNib}% File sedang diunggah</span>
                        <button className="ml-2 text-red-600" onClick={() => setfile_nib_perusahaan(null)}>
                          ✖
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-center -z-10 ">
                        <Cloudfile />
                        <span> Pilih file untuk diunggah</span>
                      </div>
                    )}
                  </span>
                  <input ref={fileInputRef} type="file" accept=".pdf" onChange={(e) => handleFileChangeNib(e, setfile_nib_perusahaan)} id="file-upload" className="hidden" />
                </label>
                <p className="text-[#A6A7A8] text-[8px]  lg:text-[12px] xl:text-sm mt-1">*Catatan: silahkan lakukan unggah File PDF, Max 10 MB</p>
                {file_nib_perusahaan && !isUploadingNib && (
                  <div className="-mt-[78px] flex items-center justify-between w-full bg-white p-[8px] border-[1.5px] border-dashed border-primary rounded-2xl z-10 mb-6">
                    <div className="flex gap-2 items-center bg-white py-2 px-1">
                      <Pdficon />
                      <p className="text-gray-700 text-sm xl:w-[200px] lg:w-[120px] truncate">{file_nib_perusahaan.name}</p>
                    </div>
                    <button className=" text-white  bg-primary py-1 px-3 rounded-xl text-[11px] " onClick={handleFileReset}>
                      Ganti
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              type="submit"
              className={`px-12 py-2 rounded-full text-white ${isFormValid() && !isUploadingNib && !isUploadingAkta && !isUploadingNpwpPic && !isUploadingKtpPic && !isUploadingKtp && !isUploadingNpwp ? "bg-primary" : "bg-gray-300 cursor-not-allowed"}`}
              disabled={!isFormValid() || isLoading}>
              {isLoading ? "......." : "Ajukan"}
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
            <p className="text-black-2 font-semibold text-lg">Berhasil Mengirim Data Legalitas</p>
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

export default DataDokumen;
