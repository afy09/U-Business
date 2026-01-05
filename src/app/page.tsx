import React from "react";
import ECommerce from "@/components/Dashboard/Konten";
import { Metadata } from "next";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import SignIn from "./auth/signin/page";

export const metadata: Metadata = {
  title: "Merchant Bisnis",
};

export default function Home() {
  return (
    <>
      <SignIn />
    </>
  );
}
