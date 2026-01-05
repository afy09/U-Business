// "use client";

// import { fetchDataUser } from "@/app/api/datauser/getDataUser";
// import { DataUser } from "@/models/DataUser";
// import React, { createContext, useContext } from "react";

// // Function to fetch data user
// export default async function getDataUser() {
//   const dataProfile = await fetchDataUser();
//   return dataProfile;
// }

// // Controller for data user
// const useDataUserController = (datauser: DataUser) => {
//   return {
//     datauser,
//   };
// };

// // Default value for the context based on DataUser interface
// const defaultDataUser: DataUser = {
//   dataDokumenPerusahaan: {
//     _id: "",
//     id_user_entreprise: {
//       email_perusahaan: "",
//       phone_perusahaan: "",
//     },
//     nama_perusahaan: "",
//     phone_perusahaan: "",
//     id_kategori_perusahaan: {
//       nama_kategori: "",
//     },
//     nama_aplikasi: "",
//     logo_aplikasi: "",
//     link_aplikasi: "",
//     file_npwp_perusahaan: "",
//     alamat: "",
//     status: "",
//     is_verified: false,
//     createdAt: "",
//     updatedAt: "",
//     kode_perusahaan: "",
//     __v: 0,
//   },
//   dataDokumenPimpinanDirektur: null, // Optional
//   dataDokumenLegalitas: null, // Optional
//   dataRekening: null, // Optional
// };

// // Create the context
// const DataUserContext = createContext<ReturnType<typeof useDataUserController>>({
//   datauser: defaultDataUser,
// });

// // Provider component
// export const DataAllUserProvider = ({ dataUser, children }: { dataUser: DataUser; children: React.ReactNode }) => {
//   return <DataUserContext.Provider value={useDataUserController(dataUser)}>{children}</DataUserContext.Provider>;
// };

// // Custom hook to use the DataUser context
// export const useProfile = () => useContext(DataUserContext);
