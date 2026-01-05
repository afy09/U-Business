import { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import Page from "@/components/Datas/page";
import { fetchDataUser } from "../../api/datauser/getDataUser";
import { fetchDataBank } from "@/app/api/databank/getBank";
import { DataBankProvider } from "@/app/context/databank/store";

export const metadata: Metadata = {
  title: "Bisnis | Data",
};

export default async function AllData() {
  const dataUser = await fetchDataUser();
  const dataBank = await fetchDataBank();
  return (
    <>
      <DataBankProvider dataBank={dataBank}>
        <Breadcrumb pageName="Data" />
        <Page dataUser={dataUser} />
      </DataBankProvider>
    </>
  );
}

export const dynamic = "force-dynamic";
