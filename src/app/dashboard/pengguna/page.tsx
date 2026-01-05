import ResponsiveTable from "@/components/Pengguna/pengguna";
import { Metadata } from "next";
import DefaultLayout from "@/components/Layouts/DefaultLayout";

const pengguna = [
  {
    idPengguna: "123456",
    NamaPengguna: "Arya",
    Email: "ar@gmail.com",
    JenisPengguna: "Premium",
    status: "Aktif",
  },
  {
    idPengguna: "123456",
    NamaPengguna: "Jamal",
    Email: "ar@gmail.com",
    JenisPengguna: "Premium",
    status: "Aktif",
  },
  {
    idPengguna: "123456",
    NamaPengguna: "Kejo",
    Email: "ar@gmail.com",
    JenisPengguna: "Premium",
    status: "Aktif",
  },
];

export const metadata: Metadata = {
  title: "Bisnis | Pengguna",
};

const Pengguna = () => {
  return <ResponsiveTable pengguna={pengguna} />;
};

export default Pengguna;
