import { Pdficon } from "@/app/auth/icons";
import React from "react";

export default function GetDataDokumen({ dataUser }: { dataUser: any }) {
  return (
    <div className="container mx-auto p-4">
      {!dataUser?.is_verified && (
        <div className="bg-[#FEEFE9] text-primary p-3 rounded-lg mb-10 text-[11px] md:text-[12px] italic text-start md:text-center">Verifikasi Sedang Diproses. Mohon tunggu, Ini mungkin memerlukan waktu beberapa saat</div>
      )}
      {/* KTP DAN SIM DIREKTUR */}
      <div className="md:flex gap-3 text-black-2 mt-5">
        <div className="w-full mb-4 md:mb-0">
          <label>Nomor Identitas Pimpinan/Direktur</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nomor_identitas_direktur}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>File Identitas Pimpinan/Direktur</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 flex gap-3 ">
            <Pdficon />
            <div className="text-primary">
              <a href={dataUser?.file_kartu_identitas_direktur} target="_blank">
                Lihat File
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* NPWP DIREKTUR */}
      <div className="md:flex gap-3 text-black-2 mt-8">
        <div className="w-full mb-4 md:mb-0">
          <label>NPWP Direktur</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.npwp_direktur}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>File NPWP Pimpinan/Direktur</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 flex gap-3 ">
            <Pdficon />
            <div className="text-primary">
              <a href={dataUser?.file_npwp_direktur} target="_blank">
                Lihat File
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* KTP PG */}
      <div className="md:flex gap-3 text-black-2 mt-5">
        <div className="w-full mb-4 md:mb-0">
          <label>Nomor Identitas Penanggung Jawab</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.no_identitas_pic}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>File Identitas Penanggung Jawab</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 flex gap-3 ">
            <Pdficon />
            <div className="text-primary">
              <a href={dataUser?.file_kartu_identitas_pic} target="_blank">
                Lihat File
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* NPWP PG */}
      <div className="md:flex gap-3 text-black-2 mt-8">
        <div className="w-full mb-4 md:mb-0">
          <label>NPWP Penanggung Jawab</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.no_npwp_pic}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>File NPWP Penanggung Jawab</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 flex gap-3 ">
            <Pdficon />
            <div className="text-primary">
              <a href={dataUser?.file_npwp_pic} target="_blank">
                Lihat File
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* AKTA */}
      <div className="md:flex gap-3 text-black-2 mt-8">
        <div className="w-full mb-4 md:mb-0">
          <label>Nomor Akta Perusahaan</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.no_akta_perusahaan}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>File Akta Perusahaan</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 flex gap-3 ">
            <Pdficon />
            <div className="text-primary">
              <a href={dataUser?.file_akta_perusahaan} target="_blank">
                Lihat File
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* NIB */}
      <div className="md:flex gap-3 text-black-2 mt-8">
        <div className="w-full mb-4 md:mb-0">
          <label>Nib Perusahaan</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 uppercase">{dataUser?.nib_perusahaan}</div>
        </div>

        <div className="w-full mb-4 md:mb-0">
          <label>File Nib Perusahaan</label>
          <div className="bg-[#FBFBFB] rounded-xl p-[10px] text-[#B7B7B7] mt-2 flex gap-3 ">
            <Pdficon />
            <div className="text-primary">
              <a href={dataUser?.file_nib_perusahaan} target="_blank">
                Lihat File
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
