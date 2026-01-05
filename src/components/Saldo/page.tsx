"use client";

import React from "react";
import SaldoRekening from "./saldo";
import RiwayatPenarikan from "./riwayat";
import { DataUser } from "@/models/DataUser";

interface TabsProps {
  dataUser: DataUser[];
}

const Saldo: React.FC<TabsProps> = ({ dataUser }) => {
  const user = dataUser[3];
  if (!user) return null;
  const dataRekening = user ? user.dataRekening : null;

  return (
    <div>
      <SaldoRekening dataUser={dataRekening} />
      <RiwayatPenarikan />
    </div>
  );
};

export default Saldo;
