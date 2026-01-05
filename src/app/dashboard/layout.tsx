import "jsvectormap/dist/jsvectormap.css";
import "flatpickr/dist/flatpickr.min.css";
import { Poppins } from "next/font/google";
import "@/css/style.css";
import React from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { DataUserProvider } from "../context/header/store";
import { fetchProfileUser } from "../api/header/getHeader";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const dataProfile = await fetchProfileUser();

  return (
    <DataUserProvider dataProfile={dataProfile}>
      <DefaultLayout>
        <div className={`${poppins.className} dark:bg-boxdark-2 dark:text-bodydark`}>{children}</div>
      </DefaultLayout>
    </DataUserProvider>
  );
}

export const dynamic = "force-dynamic";
