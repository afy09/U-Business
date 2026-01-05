"use client";
import dynamic from "next/dynamic";
import React from "react";
import Link from "next/link";
import { TransaksiToday, TotalUser } from "./icon/icon";
import Image from "next/image";
import { useProfile } from "@/app/context/header/store";

const CardDataStats = dynamic(() => import("@/components/Dashboard/Charts/CardDataStats"), {
  ssr: false,
});
const ChartThree = dynamic(() => import("@/components/Dashboard/Charts/ChartThree"), {
  ssr: false,
});
const ChartTwo = dynamic(() => import("./Charts/ChartTwo"), {
  ssr: false,
});

const ECommerce: React.FC = () => {
  const { dataProfile } = useProfile();
  return (
    <>
      <div className="text-[21px] text-[#181818] mb-3 font-semibold">Beranda</div>

      {dataProfile.is_verified === false ? (
        <div className="border border-[#DDE5E9] px-9 py-6 w-full rounded-2xl mb-4 xl:flex items-center justify-between">
          <div>
            <h1 className="text-[#181818] text-[21px] font-semibold mb-2">Lengkapi Dokumen Legalitas</h1>
            <p className="text-[15px] text-[#959595] ">
              Lengkapi semua dokumen legalitas untuk proses verifikasi dan transaksi berjalan <br /> tanpa masalah.
            </p>
          </div>
          <Link href="/dashboard/alldata">
            <div className="bg-primary rounded-full text-white text-sm py-2 px-5 w-36 mt-3 xl:mt-0 ">Lengkapi Data</div>
          </Link>
        </div>
      ) : (
        <div className="border border-[#DDE5E9] px-9 py-6 w-full rounded-2xl mb-4 xl:flex items-center justify-between">
          <div className="flex gap-5 items-center">
            <div>
              {" "}
              <Image width={70} height={70} src={"/images/user/welcome.png"} alt="Welcome" />
            </div>
            <div>
              <h1 className="text-[#181818] text-[21px] font-semibold mb-1">Selamat datang di dashboard UDIN Merchant</h1>
              <p className="text-[#959595] text-lg font-extralight">Mulai kelola semua transaksi dalam satu dashboard dengan mudah dan efiesien</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-2 2xl:gap-7.5">
        <CardDataStats title="Transaksi Hari Ini" total="Rp.0" rate="0.43%" levelUp>
          <TransaksiToday />
        </CardDataStats>
        <CardDataStats title="Total Pengguna Transaksi" total="0" rate="4.35%" levelUp>
          <TotalUser />
        </CardDataStats>
      </div>

      <div className="mt-4 grid grid-cols-12 gap-4 md:mt-6 md:gap-6 2xl:mt-7.5 2xl:gap-7.5">
        <ChartTwo />
        <ChartThree />
      </div>
    </>
  );
};

export default ECommerce;
