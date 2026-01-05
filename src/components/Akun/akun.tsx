import React from "react";
import Image from "next/image";
import { EditProfile } from "./icon";
import { useProfile } from "@/app/context/header/store";

const Akun = () => {
  const { dataProfile } = useProfile();

  return (
    <>
      <div className="md:flex justify-between items-center">
        <div className="flex gap-4 items-center mb-4">
          <div className="rounded-full border w-22 h-22 flex justify-center items-center  overflow-hidden">
            <img src={dataProfile?.photo_profile} alt="Photo Profil" className="object-cover w-full h-full" />
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-[19px] md:text-[21px] text-[#000000] font-semibold uppercase">{dataProfile?.username}</h1>
            <div className="md:flex gap-3">
              <p className="font-medium text-[12px] md:text-base">
                Pimpinan Direktur : <span className="font-normal capitalize">{dataProfile?.direktur}</span>
              </p>
              <p>|</p>
              <p className="font-medium text-[12px] md:text-base">
                User ID : <span className="font-normal">{dataProfile?.kode_perusahaan}</span>
              </p>
            </div>
          </div>
        </div>
        <div className="mb-3 md:mt-0">
          <button className="bg-primary py-2 px-5 text-white rounded-full flex gap-3 items-center">
            <EditProfile />
            Edit Profile
          </button>
        </div>
      </div>
    </>
  );
};

export default Akun;
