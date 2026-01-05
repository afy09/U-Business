"use client";

import React from "react";
import { Pdficon, Imgicon } from "@/app/auth/icons";
// import { DataUser } from "@/models/DataUser";

// Import sesuai struktur folder Anda

const DataPerusahaan = ({ dataUser }: { dataUser: any }) => {
  return (
    <div className="container mx-auto p-4">
      {/* NAMA DAN PROYEK */}
      <div className="md:flex gap-3 text-black-2">
        <div className="w-full mb-4 md:mb-0">
          <label>Nama Perusahaan</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nama_perusahaan}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>Nama Proyek</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nama_aplikasi}</div>
        </div>
      </div>

      {/* EMAIL DAN NO TLPN */}
      <div className="md:flex gap-3 text-black-2 md:mt-9">
        <div className="w-full mb-4 md:mb-0">
          <label>Email</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 ">{dataUser?.id_user_entreprise.email_perusahaan}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>Nomor Telepon</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2">{dataUser?.id_user_entreprise.phone_perusahaan}</div>
        </div>
      </div>

      {/* KATEGORI DAN NO LINK */}
      <div className="md:flex gap-3 text-black-2 md:mt-9">
        <div className="w-full mb-4 md:mb-0">
          <label>Kategori Perusahaan</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 ">{dataUser?.id_kategori_perusahaan.nama_kategori}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>Link Web atau playstore</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2">{dataUser?.link_aplikasi}</div>
        </div>
      </div>

      {/*NPWP */}
      <div className="md:flex gap-3 text-black-2 md:mt-9">
        <div className="w-full mb-4 md:mb-0">
          <label>NPWP</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 flex gap-3 ">
            <Pdficon />
            <div className="text-primary">
              <a href={dataUser?.file_npwp_perusahaan} target="_blank">
                Lihat File
              </a>
            </div>
          </div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>Logo Aplikasi</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 flex gap-3 ">
            <Imgicon />
            <div className="text-primary">
              <a href={dataUser?.logo_aplikasi} target="_blank">
                Lihat Gambar
              </a>
            </div>
          </div>
        </div>
      </div>

      {/*ALAMAT */}
      <div className="md:flex md:gap-3 text-black-2 md:mt-9">
        <div className="w-full mb-4 md:mb-0">
          <label>Alamat</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 ">{dataUser?.alamat}</div>
        </div>
      </div>
    </div>
  );
};

export default DataPerusahaan;
