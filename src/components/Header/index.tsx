"use client";
import { useState, useEffect } from "react";
import DropdownNotification from "./DropdownNotification";
import DropdownUser from "./DropdownUser";
import { DashbordSandbox, ArrowHeader } from "./icon";
import { useRouter } from "next/navigation";
import { useProfile } from "@/app/context/header/store";

const Header = (props: { sidebarOpen: string | boolean | undefined; setSidebarOpen: (arg0: boolean) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Dashboard Bisnis");
  const router = useRouter();

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
    window.location.reload();

    // Simpan mode ke localStorage
    if (option === "Dashboard Bisnis") {
      localStorage.setItem("mode", "production");
    } else if (option === "Dashboard Sandbox") {
      localStorage.setItem("mode", "sandbox");
    }
  };

  // useEffect(() => {
  //   if (dataProfile?.is_verified === false) {
  //     // Redirect ke halaman /dashboard jika is_verified === false
  //     router.push("/dashboard");
  //   }
  // }, [dataProfile, router]);

  useEffect(() => {
    const savedMode = localStorage.getItem("mode");
    if (savedMode === "sandbox") {
      setSelectedOption("Dashboard Sandbox");
    } else {
      setSelectedOption("Dashboard Bisnis");
    }
  }, []);

  return (
    <header className="sticky top-0 z-999 flex w-full bg-white drop-shadow-1 dark:bg-boxdark dark:drop-shadow-none">
      <div className="flex flex-grow items-center justify-between px-4 py-4 shadow-2 md:px-6 2xl:px-11">
        <div className="flex items-center gap-2 sm:gap-4 lg:hidden">
          {/* <!-- Hamburger Toggle BTN --> */}
          <button
            aria-controls="sidebar"
            onClick={(e) => {
              e.stopPropagation();
              props.setSidebarOpen(!props.sidebarOpen);
            }}
            className="z-99999 block rounded-sm border border-stroke bg-white p-1.5 shadow-sm dark:border-strokedark dark:bg-boxdark lg:hidden">
            <span className="relative block h-5.5 w-5.5 cursor-pointer">
              <span className="du-block absolute right-0 h-full w-full">
                <span className={`relative left-0 top-0 my-1 block h-0.5 w-0 rounded-sm bg-black delay-[0] duration-200 ease-in-out dark:bg-white ${!props.sidebarOpen && "!w-full delay-300"}`}></span>
                <span className={`relative left-0 top-0 my-1 block h-0.5 w-0 rounded-sm bg-black delay-150 duration-200 ease-in-out dark:bg-white ${!props.sidebarOpen && "delay-400 !w-full"}`}></span>
                <span className={`relative left-0 top-0 my-1 block h-0.5 w-0 rounded-sm bg-black delay-200 duration-200 ease-in-out dark:bg-white ${!props.sidebarOpen && "!w-full delay-500"}`}></span>
              </span>
              <span className="absolute right-0 h-full w-full rotate-45">
                <span className={`absolute left-2.5 top-0 block h-full w-0.5 rounded-sm bg-black delay-300 duration-200 ease-in-out dark:bg-white ${!props.sidebarOpen && "!h-0 !delay-[0]"}`}></span>
                <span className={`delay-400 absolute left-0 top-2.5 block h-0.5 w-full rounded-sm bg-black duration-200 ease-in-out dark:bg-white ${!props.sidebarOpen && "!h-0 !delay-200"}`}></span>
              </span>
            </span>
          </button>
          {/* <!-- Hamburger Toggle BTN --> */}
        </div>

        {/* DROPDOWN SANDBOX AND BISNIS */}
        <div className="relative">
          <div onClick={toggleDropdown} className="p-2 text-[#181818] font-semibold text-[14px] md:text-[19px] rounded-md cursor-pointer flex gap-5 items-center">
            <div className="hidden md:block">
              <DashbordSandbox />
            </div>
            {selectedOption}
            <div className="hidden md:block">
              <ArrowHeader />
            </div>
          </div>

          {isOpen && (
            <ul className="absolute top-full left-0 mt-1 w-full border border-gray-300 rounded-md bg-white">
              <li onClick={() => handleOptionClick("Dashboard Bisnis")} className="p-2 hover:bg-gray-100 cursor-pointer text-center">
                Dashboard Bisnis
              </li>
              <li onClick={() => handleOptionClick("Dashboard Sandbox")} className="p-2 hover:bg-gray-100 cursor-pointer text-center">
                Dashboard Sandbox
              </li>
            </ul>
          )}
        </div>

        <div className="flex items-center gap-3 2xsm:gap-7">
          <ul className="flex items-center gap-2 2xsm:gap-4">
            {/* <!-- Notification Menu Area --> */}
            <DropdownNotification />
            {/* <!-- Notification Menu Area --> */}
          </ul>

          {/* <!-- User Area --> */}
          <DropdownUser />
          {/* <!-- User Area --> */}
        </div>
      </div>
    </header>
  );
};

export default Header;
