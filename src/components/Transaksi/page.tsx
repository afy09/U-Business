import React from "react";
import ResponsiveTable from "./transaksi";

const transactions = [
  {
    idOrder: "123456",
    jenisTransaksi: "Transfer Bank",
    metodeTransaksi: "Virtual Account",
    nominal: 500000,
    status: "Sukses",
  },
  {
    idOrder: "123457",
    jenisTransaksi: "E-Wallet",
    metodeTransaksi: "OVO",
    nominal: 200000,
    status: "Diproses",
  },
  {
    idOrder: "123458",
    jenisTransaksi: "Transfer Bank",
    metodeTransaksi: "Virtual Account",
    nominal: 300000,
    status: "Gagal",
  },
];

const Transaksi: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Daftar Transaksi</h1>
      <ResponsiveTable transactions={transactions} />
    </div>
  );
};

export default Transaksi;
