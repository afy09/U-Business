import React from "react";
import ECommerce from "@/components/Dashboard/Konten";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bisnis | Beranda",
};

export default function Home() {
  return (
    <>
      <ECommerce />
    </>
  );
}
