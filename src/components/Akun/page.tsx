"use client";

import { useState } from "react";
import DetailAkun from "./detailakun";
import LogAktivitas from "./logaktivitas";
import Akun from "./akun";
import { DataUser } from "@/models/DataUser";

interface TabProps {
  label: string;
  activeTab: string;
  onClick: (tab: string) => void;
}

const Tab: React.FC<TabProps> = ({ label, activeTab, onClick }) => {
  const isActive = activeTab === label;

  return (
    <li className={`cursor-pointer px-4 py-2 text-[17px] font-semibold ${isActive ? "border-b-2 border-red-500 text-red-500" : "text-gray-500"}`} onClick={() => onClick(label)}>
      {label}
    </li>
  );
};

interface TabsProps {
  dataUser: DataUser[];
}

const Tabs: React.FC<TabsProps> = ({ dataUser }) => {
  const [activeTab, setActiveTab] = useState("Detail Data");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  // Pastikan Anda hanya mengambil data dari index yang Anda butuhkan
  const user = dataUser[0];
  const user1 = dataUser[1];

  const { dataDokumenPerusahaan } = user;
  const { dataDokumenPimpinanDirektur } = user1;

  return (
    <div>
      <Akun />
      <ul className="flex gap-4  mb-4">
        <Tab label="Detail Data" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="Log Aktivitas" activeTab={activeTab} onClick={handleTabClick} />
      </ul>
      <div className="mt-4">
        {activeTab === "Detail Data" && <DetailAkun dataUser={dataDokumenPerusahaan && dataDokumenPimpinanDirektur} />} {/* Ini dari impor */}
        {activeTab === "Log Aktivitas" && <LogAktivitas />}
      </div>
    </div>
  );
};

export default Tabs;
