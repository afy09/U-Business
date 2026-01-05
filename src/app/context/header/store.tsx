"use client";

import { fetchProfileUser } from "@/app/api/header/getHeader";
import { DataProfileUser } from "@/models/DataUser";
import React, { createContext, useContext } from "react";

export default async function getProfileUser() {
  const dataProfile = await fetchProfileUser();
  return dataProfile;
}

const useProfileUserController = (dataProfile: DataProfileUser) => {
  return {
    dataProfile,
  };
};

const DataProfileContext = createContext<ReturnType<typeof useProfileUserController>>({
  dataProfile: {
    username: "",
    photo_profile: "",
    is_verified: false,
    email_perusahaan: "",
    direktur: "",
    kode_perusahaan: "",
    phone_perusahaan: "",
    nama_aplikasi: "",
    key: {
      key_production: "",
      key_sandbox: "",
    },
  },
});

export const DataUserProvider = ({ dataProfile, children }: { dataProfile: DataProfileUser; children: React.ReactNode }) => {
  return <DataProfileContext.Provider value={useProfileUserController(dataProfile)}>{children}</DataProfileContext.Provider>;
};

export const useProfile = () => useContext(DataProfileContext);
