"use client";

import { useState } from "react";
import DataPerusahaan from "./DataPerusahaan";
import DataPimpinan from "./DataPimpinan";
import ValidRekening from "./validRekening";
import ValidDokumen from "./validDokumen";
import { DataUser } from "@/models/DataUser";

interface TabProps {
  label: string;
  activeTab: string;
  onClick: (tab: string) => void;
  hasData: boolean; // To determine if data exists for the tab
}

const Tab: React.FC<TabProps> = ({ label, activeTab, onClick, hasData }) => {
  const isActive = activeTab === label;

  return (
    <li className={`cursor-pointer px-4 py-2 text-[12px] md:text-[17px] font-semibold flex items-center ${isActive ? "border-b-2 border-red-500 text-red-500" : "text-gray-500"}`} onClick={() => onClick(label)}>
      {label}
      <div className="">{!hasData && <div className="ml-2 bg-custom-gradient text-black w-3 h-3 rounded-full text-[10px]" title="Data harus segera diisi"></div>}</div>
    </li>
  );
};

interface TabsProps {
  dataUser: DataUser[];
}

const Tabs: React.FC<TabsProps> = ({ dataUser }) => {
  const [activeTab, setActiveTab] = useState("Data Perusahaan");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  // Pastikan Anda hanya mengambil data dari index yang Anda butuhkan
  const user = dataUser[0] || null;
  const user1 = dataUser[1] || null;
  const user2 = dataUser[2] || null;
  const user3 = dataUser[3] || null; // Misalnya, hanya mengambil data dari index ke-0

  if (!user && !user1 && !user2 && !user3) return null; // Jika tidak ada user, jangan render apa pun

  const dataDokumenPerusahaan = user ? user.dataDokumenPerusahaan : null;
  const dataDokumenPimpinanDirektur = user1 ? user1.dataDokumenPimpinanDirektur : null;
  const dataDokumenLegalitas = user2 ? user2.dataDokumenLegalitas : null;
  const dataRekening = user3 ? user3.dataRekening : null;

  return (
    <div>
      {/* Tabs untuk beralih antar data */}
      <ul className="flex flex-wrap justify-start md:justify-between mb-4">
        <Tab
          label="Data Perusahaan"
          activeTab={activeTab}
          onClick={handleTabClick}
          hasData={!!dataDokumenPerusahaan} // Check if data exists for this tab
        />
        <Tab
          label="Data Pimpinan/Direktur"
          activeTab={activeTab}
          onClick={handleTabClick}
          hasData={!!dataDokumenPimpinanDirektur} // Check if data exists for this tab
        />
        <Tab
          label="Data Dokumen Legalitas"
          activeTab={activeTab}
          onClick={handleTabClick}
          hasData={!!dataDokumenLegalitas} // Check if data exists for this tab
        />
        <Tab
          label="Data Rekening"
          activeTab={activeTab}
          onClick={handleTabClick}
          hasData={!!dataRekening} // Check if data exists for this tab
        />
      </ul>

      {/* Menampilkan data sesuai tab aktif */}
      <div className="mt-4">
        {activeTab === "Data Perusahaan" && dataDokumenPerusahaan && <DataPerusahaan dataUser={dataDokumenPerusahaan} />}
        {activeTab === "Data Pimpinan/Direktur" && dataDokumenPimpinanDirektur && <DataPimpinan dataUser={dataDokumenPimpinanDirektur} />}
        {activeTab === "Data Dokumen Legalitas" && <ValidDokumen dataUser={dataDokumenLegalitas !== null ? dataDokumenLegalitas : null} />}
        {activeTab === "Data Rekening" && <ValidRekening dataUser={dataRekening !== null ? dataRekening : null} />}
      </div>
    </div>
  );
};

export default Tabs;
