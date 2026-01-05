import React from "react";
import { IconRiwayatAktivasi } from "./icon";

const logaktivitas = () => {
  return (
    <div>
      <h1 className="text-[21px] text-black-2 font-semibold my-5">Riwayat Aktivasi</h1>
      <div className="border rounded-2xl w-full md:flex justify-between items-center  p-3">
        <div className="flex gap-3 items-center">
          <div>
            <IconRiwayatAktivasi />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[#252525] text-[21px] font-semibold">Penarikan Saldo</p>
            <p className="text-[#6D6D6D] text-[17px]">Berhasil melakukan penarikan saldo Rp. 1.000.000</p>
          </div>
        </div>

        <div className="text-[#252525] text-[13px] md:text-[19px] mt-2 md:mt-0 font-semibold text-end">3 Menit Yang Lau</div>
      </div>

      <div className="border rounded-2xl w-full md:flex justify-between items-center  p-3 mt-3">
        <div className="flex gap-3 items-center">
          <div>
            <IconRiwayatAktivasi />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[#252525] text-[21px] font-semibold">Penarikan Saldo</p>
            <p className="text-[#6D6D6D] text-[17px]">Berhasil melakukan penarikan saldo Rp. 1.000.000</p>
          </div>
        </div>

        <div className="text-[#252525] text-[13px] md:text-[19px] mt-2 md:mt-0 font-semibold text-end">3 Menit Yang Lau</div>
      </div>
    </div>
  );
};

export default logaktivitas;
