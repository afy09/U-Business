import { useProfile } from "@/app/context/header/store";
import React from "react";
// Import sesuai struktur folder Anda

const DetailAkun = ({ dataUser }: { dataUser: any }) => {
  const { dataProfile } = useProfile();
  return (
    <div className="container mx-auto p-4">
      {/* NAMA DAN PROYEK */}
      <div className="md:flex gap-3 text-black-2">
        <div className="w-full">
          <label>Nama Perusahaan</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataProfile?.username}</div>
        </div>

        <div className="w-full">
          <label>Nama Proyek</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataProfile?.nama_aplikasi}</div>
        </div>
      </div>

      {/* EMAIL DAN NO TLPN */}
      <div className="md:flex gap-3 text-black-2 md:mt-9">
        <div className="w-full">
          <label>Email Perusahaan</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 ">{dataProfile?.email_perusahaan}</div>
        </div>

        <div className="w-full">
          <label>Nomor Telepon Perusahaan</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2">{dataProfile?.phone_perusahaan}</div>
        </div>
      </div>

      {/* NAMA PENAGGUNG JAWAB DAN NAMA PIMPINAN */}
      <div className="md:flex gap-3 text-black-2 md:mt-9">
        <div className="w-full">
          <label>Nama Pimpinan/Direktur</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nama_direktur}</div>
        </div>

        <div className="w-full">
          <label>Nama Penaggung Jawab</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nama_penanggung_jawab}</div>
        </div>
      </div>

      {/* EMAIL PIMPINAN DAN NO TLPN PIMPINAN */}
      <div className="md:flex gap-3 text-black-2 md:mt-9">
        <div className="w-full">
          <label>Email Direktur</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 ">{dataUser?.email_direktur}</div>
        </div>

        <div className="w-full">
          <label>No Telepon</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2">{dataUser?.phone_direktur}</div>
        </div>
      </div>

      {/*KATA SANDI*/}
      <div className="flex gap-3 text-black-2 mt-9">
        <div className="w-full">
          <label>Kata Sandi</label>
          <div className="flex justify-between items-center ">
            <div className=" rounded-xl  text-[#B7B7B7] text-[50px] md:text-[80px] -mt-11 ">........</div>
            <div>
              <button className="bg-white text-primary border border-primary rounded-full px-7 py-2">Ubah Kata Sandi</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailAkun;
