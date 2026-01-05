"use client";

import React from "react";

// Import sesuai struktur folder Anda

const DataPimpinan = ({ dataUser }: { dataUser: any }) => {
  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col gap-5 text-black-2">
        <div className="w-full">
          <label>Nama Pimpinan/Direktur</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nama_direktur}</div>
        </div>

        <div className="w-full">
          <label>Nama Penanggung Jawab</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nama_penanggung_jawab}</div>
        </div>

        <div className="w-full">
          <label>Email</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2">{dataUser?.email_direktur}</div>
        </div>

        <div className="w-full">
          <label>Nomor Telepon </label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2">{dataUser?.phone_direktur}</div>
        </div>
      </div>
    </div>
  );
};

export default DataPimpinan;
