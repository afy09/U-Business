"use client";

import "jsvectormap/dist/jsvectormap.css";
import "flatpickr/dist/flatpickr.min.css";
import { Poppins } from "next/font/google";
import "@/css/style.css";
import React, { useEffect } from "react";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

// Fungsi untuk menampilkan pesan peringatan di console
const consoleWarning = () => {
  console.log("%cPeringatan!", "color: red; font-size: 50px; font-weight: bold;");
  console.log(
    "%cIni adalah fitur browser yang ditujukan untuk developer. Jika seseorang meminta Anda untuk menyalin-menempel sesuatu di sini untuk mengaktifkan fitur akun atau meretas akun seseorang, ini adalah penipuan dan dapat memberikan mereka akses ke akun Anda.",
    "color: gray; font-size: 20px;"
  );
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Menggunakan useEffect untuk memanggil consoleWarning hanya pada saat komponen dirender
  useEffect(() => {
    consoleWarning();
  }, []);

  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <div className={`${poppins.className} dark:bg-boxdark-2 dark:text-bodydark`}>{children}</div>
      </body>
    </html>
  );
}
