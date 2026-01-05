"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import SidebarItem from "@/components/Sidebar/SidebarItem";
import ClickOutside from "@/components/ClickOutside";
import useLocalStorage from "@/hooks/useLocalStorage";
import { Beranda, Data, Pengguna, Saldo, Transaksi, Akun, Umum, Keluar, ArrowRight } from "./icon/icon";
import { removeToken } from "@/libs/axiosInstance";
import { deleteCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { useProfile } from "@/app/context/header/store";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (arg: boolean) => void;
}

interface MenuItem {
  icon: React.ReactNode;
  label: string;
  route: string;
  action?: string;
  needsVerification?: boolean;
}

const menuGroups: { name: string; menuItems: MenuItem[] }[] = [
  {
    name: "Menu Utama",
    menuItems: [
      {
        icon: <Beranda />,
        label: "Beranda",
        route: "/dashboard",
      },
      {
        icon: <Saldo />,
        label: "Saldo",
        route: "/dashboard/saldo",
        needsVerification: true,
      },
      {
        icon: <Transaksi />,
        label: "Transaksi",
        route: "/dashboard/transaksi",
        needsVerification: true,
      },
    ],
  },
  {
    name: "Manajemen",
    menuItems: [
      {
        icon: <Data />,
        label: "Data",
        route: "/dashboard/alldata",
      },
      {
        icon: <Pengguna />,
        label: "Pengguna",
        route: "/dashboard/pengguna",
        needsVerification: true,
      },
    ],
  },
  {
    name: "Pengaturan",
    menuItems: [
      {
        icon: <Akun />,
        label: "Akun",
        route: "/dashboard/akun",
        needsVerification: true,
      },
      {
        icon: <Umum />,
        label: "Umum",
        route: "/dashboard/umum",
        needsVerification: true,
      },
      {
        icon: <Keluar />,
        label: "Keluar",
        route: "/",
        needsVerification: true,
        action: "logout", // Added optional action property
      },
    ],
  },
];

const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const router = useRouter();
  const { dataProfile } = useProfile();
  const [pageName, setPageName] = useLocalStorage("selectedMenu", "dashboard");
  const [mode, setMode] = useState("production"); // Default mode

  useEffect(() => {
    const savedMode = localStorage.getItem("mode");
    setMode(savedMode || "production");
  }, []);

  // Check if user is verified
  const isVerified = dataProfile?.is_verified;

  const handleLogout = () => {
    localStorage.clear();
    removeToken();
    deleteCookie("token", { path: "/" });
    router.push("/");
    removeAllCookies();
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

  // useEffect(() => {
  //   if (dataProfile && dataProfile.is_verified === false) {
  //     // Redirect ke halaman /dashboard jika is_verified === false
  //     router.push("/dashboard");
  //   }
  // }, [dataProfile, router]);

  return (
    <ClickOutside onClick={() => setSidebarOpen(false)}>
      <aside
        className={`fixed left-0 top-0 z-9999 flex h-screen w-72.5 flex-col border-e-[1px] overflow-y-hidden  duration-300 ease-linear dark:bg-boxdark lg:translate-x-0 ${mode === "sandbox" ? "bg-[#FFFDFD]" : "bg-boxdark dark:bg-boxdark"} ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        {/* <!-- SIDEBAR HEADER --> */}
        <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-0 lg:mt-10">
          <Link href="/">
            <Image width={90} height={32} src={"/images/logo/udin-logo.png"} alt="Logo" priority />
          </Link>

          <button onClick={() => setSidebarOpen(!sidebarOpen)} aria-controls="sidebar" className="block lg:hidden">
            <ArrowRight />
          </button>
        </div>
        {/* <!-- SIDEBAR HEADER --> */}

        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          {/* <!-- Sidebar Menu --> */}
          <nav className="mt-5 px-4 py-4 lg:mt-9 lg:px-6">
            {menuGroups.map((group, groupIndex) => (
              <div key={groupIndex}>
                <h3 className="mb-4 ml-4 text-[15px] text-gray-400">{group.name}</h3>

                <ul className="mb-6 flex flex-col gap-1.5">
                  {group.menuItems.map((menuItem, menuIndex) => (
                    <li key={menuIndex}>
                      {menuItem?.action === "logout" ? (
                        <button onClick={handleLogout} className={`flex items-center  px-4 py-2 gap-2 text-left w-full ${mode === "sandbox" ? "text-[#959595]" : "text-bodydark1"}`}>
                          {menuItem.icon}
                          {menuItem.label}
                        </button>
                      ) : (
                        <SidebarItem
                          item={menuItem}
                          pageName={pageName}
                          setPageName={setPageName}
                          disabled={!isVerified && ["Saldo", "Transaksi", "Pengguna", "Akun", "Umum"].includes(menuItem.label)} // Disable based on isVerified
                          customStyle={!isVerified && ["Saldo", "Transaksi", "Pengguna", "Akun", "Umum"].includes(menuItem.label) ? "text-gray-600 cursor-not-allowed" : ""} // Dark gray color if disabled
                        />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          {/* <!-- Sidebar Menu --> */}
        </div>
      </aside>
    </ClickOutside>
  );
};

export default Sidebar;
