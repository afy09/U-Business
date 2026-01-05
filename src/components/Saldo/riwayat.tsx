"use client";

import React, { useState } from "react";
import { SaldoKosong, Detail } from "@/components/Saldo/icon/icon";

const RiwayatPenarikan: React.FC = () => {
  const [activeMonth, setActiveMonth] = useState(0);

  const penarikanData = [
    { month: "Jan", data: "" },
    { month: "Feb", data: "Data Penarikan Februari" },
    { month: "Maret", data: "Data Penarikan Maret" },
    { month: "April", data: "Data Penarikan April" },
    { month: "Mei", data: "Data Penarikan Mei" },
    { month: "Juni", data: "Data Penarikan Juni" },
    { month: "Juli", data: "Data Penarikan Juli" },
    { month: "Agust", data: "Data Penarikan Agustus" },
    { month: "Sept", data: "Data Penarikan September" },
    { month: "Okt", data: "Data Penarikan Oktober" },
    { month: "Nov", data: "Data Penarikan November" },
    { month: "Des", data: "Data Penarikan Desember" },
  ];

  return (
    <div className="p-6 mt-8">
      <div className="md:flex  justify-between items-center mb-6">
        <h1 className="text-lg font-semibold">Riwayat Penarikan</h1>
        <button className="text-sm text-red-500 flex gap-2 items-center mt-4 md:mt-0 ">
          Lihat detail mutasi <Detail />{" "}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 md:gap-0 md:justify-between flex-wrap  border-b mb-6">
        {penarikanData.map((month, index) => (
          <button
            key={index}
            className={`pb-2 text-sm ${activeMonth === index ? "text-red-500 border-b-2 border-red-500" : "text-gray-400"}`}
            onClick={() => setActiveMonth(index)}
          >
            {month.month}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex flex-col items-center mt-10">
        {penarikanData[activeMonth].data ? (
          <div className="text-center">
            {/* Konten riwayat penarikan berdasarkan bulan */}
            <p className="text-lg font-semibold">
              {penarikanData[activeMonth].data}
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="hidden md:block  mb-4">
              <SaldoKosong />
            </div>
            <p className="text-black text-2xl mb-3 font-bold">
              Riwayat Penarikan Kosong{" "}
            </p>
            <p className="text-sm text-gray-500">
              Belum ada riwayat penarikan saldo saat ini
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiwayatPenarikan;
