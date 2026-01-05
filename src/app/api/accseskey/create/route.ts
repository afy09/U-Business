import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Gunakan req.formData() untuk mendapatkan data dari FormData
    const formData = await req.formData();

    // Ambil data dari FormData dan pastikan untuk memeriksa null
    const password = formData.get("password") as string;
    // Siapkan data yang akan dikirim
    const dataToSend = new FormData();
    dataToSend.append("password", password);

    // Kirim data menggunakan POST request
    const response = await axiosInstance.post("/entreprise/check-password", dataToSend, {
      headers: {
        "Content-Type": "multipart/form-data", // Pastikan header ini disertakan
      },
    });

    return NextResponse.json(
      {
        message: "Uploaded successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error uploading:", error);
    // return NextResponse.json({ message: "Error uploading" }, { status: 500 });
  }
}
