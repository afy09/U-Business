"use-client";

import React from "react";
import "./style.css";

export default function SaldoRekening({ dataUser }: { dataUser: any }) {
  return (
    <div className="md:flex gap-10">
      <div className="bg-[#1A1A1A] rounded-2xl text-white w-full">
        <div className=" bg-saldo  px-8 py-10">
          <h2 className="text-[21px] font-semibold">Total Saldo</h2>
          <div className="my-10 text-[43px] font-bold">Rp. 0</div>
          <div className="  flex justify-end ">
            <button className="bg-[#F5F6F8] rounded-full p-3 w-[170px] text-[#B7B7B7]">Tarik Saldo</button>
          </div>
        </div>
      </div>

      <div className="text-black w-full flex flex-col justify-between  text-[10px] md:text-base mt-7 md:mt-0">
        <div className="flex flex-col gap-3">
          <div className="flex gap-5 ">
            <p className="w-36 md:w-59">Nama Pemilik Rekening</p>
            <p>:</p>
            <p className="uppercase">{dataUser?.nama_pemilik}</p>
          </div>
          <div className="flex gap-5 ">
            <p className="w-36 md:w-59 ">Nama Bank</p>
            <p>:</p>
            <p>{dataUser?.nama_bank}</p>
          </div>
          <div className="flex gap-5 ">
            <p className="w-36 md:w-59">Nomor Rekening</p>
            <p>:</p>
            <p>{dataUser?.nomor_rekening}</p>
          </div>
          <div className="flex gap-5 ">
            <p className="w-36 md:w-59">Cabang Bank</p>
            <p>:</p>
            <p>{dataUser?.kantor_cabang}</p>
          </div>
        </div>
        <div className="border border-primary text-primary rounded-full bg-white text-center p-3 w-full ">Ubah Data</div>
      </div>
    </div>
  );
}
