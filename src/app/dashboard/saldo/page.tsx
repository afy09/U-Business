import Saldo from "@/components/Saldo/page";
import { Metadata } from "next";
import { fetchDataUser } from "../../api/datauser/getDataUser";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";

export const metadata: Metadata = {
  title: "Bisnis | Saldo",
};

export default async function SaldoPage() {
  const dataUser = await fetchDataUser();
  return (
    <>
      <Breadcrumb pageName="Saldo" />
      <Saldo dataUser={dataUser} />
    </>
  );
}
