import React from "react";

export default function GetDataDokumen({ dataUser }: { dataUser: any }) {
  return (
    <div className="container mx-auto p-4">
      {!dataUser?.is_verified && (
        <div className="bg-[#FEEFE9] text-primary p-3 rounded-lg mb-10 text-[11px] md:text-[12px] italic text-start md:text-center">Verifikasi Sedang Diproses. Mohon tunggu, Ini mungkin memerlukan waktu beberapa saat</div>
      )}
      {/* NAMA BANK DAN NOREK */}
      <div className="md:flex gap-3 text-black-2 mt-5">
        <div className="w-full mb-4 md:mb-0">
          <label>Nama Bank</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nama_bank}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>Nomor Rekening</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nomor_rekening}</div>
        </div>
      </div>

      {/* NAMA PEMILIK DAN KANTOR CABANG */}
      <div className="md:flex gap-3 text-black-2 mt-5">
        <div className="w-full mb-4 md:mb-0">
          <label>Nama Pemilik</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nama_pemilik}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>Kantor Cabang</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.kantor_cabang}</div>
        </div>
      </div>
    </div>
  );
}
