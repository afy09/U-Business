import { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import Page from "@/components/Akun/page";
import { fetchDataUser } from "@/app/api/datauser/getDataUser";

export const metadata: Metadata = {
  title: "Bisnis | Akun",
};

export default async function AllData() {
  const dataUser = await fetchDataUser();
  return (
    <>
      <Breadcrumb pageName="Akun" />
      <Page dataUser={dataUser} />
    </>
  );
}

export const dynamic = "force-dynamic";
