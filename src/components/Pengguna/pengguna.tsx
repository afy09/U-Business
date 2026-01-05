import React from "react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Export } from "../Transaksi/icon/icon";

interface Pengguna {
  idPengguna: string;
  NamaPengguna: string;
  Email: string;
  JenisPengguna: string;
  status: string;
}

interface TableProps {
  pengguna: Pengguna[];
}

const ResponsiveTable: React.FC<TableProps> = ({ pengguna }) => {
  return (
    <div className="overflow-x-auto">
      <div className="flex justify-between">
        <Breadcrumb pageName="Pengguna" />
        <div className="flex gap-3 items-center">
          <input type="date" />
          <div className="">
            <button className="bg-primary text-white py-2 px-7 rounded-full flex gap-3 items-center">
              <Export />
              Export
            </button>
          </div>
        </div>
      </div>
      <table className="min-w-full bg-white border border-gray-200 mt-5">
        <thead>
          <tr>
            <th className="px-4 py-2 border-b">ID Pengguna</th>
            <th className="px-4 py-2 border-b">Nama Pengguna</th>
            <th className="px-4 py-2 border-b">Email</th>
            <th className="px-4 py-2 border-b">Jenis Pengguna</th>
            <th className="px-4 py-2 border-b">Status</th>
            <th className="px-4 py-2 border-b">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {pengguna.map((Pengguna) => (
            <tr key={Pengguna.idPengguna} className="text-center">
              <td className="px-4 py-2 border-b">{Pengguna.idPengguna}</td>
              <td className="px-4 py-2 border-b">{Pengguna.NamaPengguna}</td>
              <td className="px-4 py-2 border-b">{Pengguna.Email}</td>
              <td className="px-4 py-2 border-b">{Pengguna.JenisPengguna}</td>
              <td className={`px-4 py-2 border-b ${Pengguna.status === "Aktif" ? "text-blue-700" : Pengguna.status === "Gagal" ? "text-red-500" : "text-yellow-500"}`}>{Pengguna.status}</td>
              <td className="px-4 py-2 border-b">
                <button className="text-primary">Lihat Detail</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResponsiveTable;
