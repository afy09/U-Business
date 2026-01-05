import ResponsiveTable from "@/components/Transaksi/transaksi";
import { Metadata } from "next";
import DefaultLayout from "@/components/Layouts/DefaultLayout";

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

export const metadata: Metadata = {
  title: "Bisnis | Transaksi",
};

const Transaksi = () => {
  return (
    <>
      <ResponsiveTable transactions={transactions} />
    </>
  );
};

export default Transaksi;
