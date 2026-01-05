"use client";

import { useState } from "react";
import Link from "next/link";
import ClickOutside from "@/components/ClickOutside";
import { ArrowTwo, MyLogout, MyProfile, MySeting } from "./icon";
import { useProfile } from "@/app/context/header/store";
import { removeToken } from "@/libs/axiosInstance";
import { deleteCookie } from "cookies-next";
import { useRouter } from "next/navigation";

const DropdownUser = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { dataProfile } = useProfile();
  const router = useRouter();

  const isDisabled = dataProfile?.is_verified === false; // Kondisi untuk disable link

  const handleLogout = () => {
    localStorage.clear(); // Hapus semua item dari localStorage
    removeToken();
    removeAllCookies(); // Hapus semua cookies
    router.push("/");
    window.location.reload();
  };

  const removeAllCookies = () => {
    const cookies = document.cookie.split(";");

    // Hapus setiap cookie
    cookies.forEach((cookie) => {
      const cookieName = cookie.split("=")[0].trim();
      deleteCookie(cookieName, { path: "/" });
    });
  };

  return (
    <ClickOutside onClick={() => setDropdownOpen(false)} className="relative">
      <Link onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-4" href="#">
        <div className="h-14 w-14 rounded-full border overflow-hidden">
          <img src={dataProfile?.photo_profile} alt="" className="object-cover w-full h-full" />
        </div>
        <span className="hidden text-right lg:block">
          <span className="block text-sm font-medium text-black dark:text-white uppercase">{dataProfile?.username}</span>
        </span>
        <span>
          <ArrowTwo />
        </span>
      </Link>

      {/* <!-- Dropdown Start --> */}
      {dropdownOpen && (
        <div className="absolute right-0 mt-4 flex w-62.5 flex-col rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
          <ul className="flex flex-col gap-5 border-b border-stroke px-6 py-7.5 dark:border-strokedark">
            <li>
              <Link
                href={isDisabled ? "#" : "/dashboard/akun"}
                className={`flex items-center gap-3.5 text-sm font-medium duration-300 ease-in-out lg:text-base ${isDisabled ? "text-gray-400 cursor-not-allowed" : "hover:text-primary"}`}
                onClick={(e) => isDisabled && e.preventDefault()}>
                <MyProfile />
                Profile
              </Link>
            </li>
            <li>
              <Link
                href={isDisabled ? "#" : "/dashboard/umum"}
                className={`flex items-center gap-3.5 text-sm font-medium duration-300 ease-in-out lg:text-base ${isDisabled ? "text-gray-400 cursor-not-allowed" : "hover:text-primary"}`}
                onClick={(e) => isDisabled && e.preventDefault()}>
                <MySeting />
                Umum
              </Link>
            </li>
          </ul>
          <button onClick={handleLogout} className="flex items-center gap-3.5 px-6 py-4 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base">
            <MyLogout />
            Keluar
          </button>
        </div>
      )}
      {/* <!-- Dropdown End --> */}
    </ClickOutside>
  );
};

export default DropdownUser;
