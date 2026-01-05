import axiosInstance from "@/libs/axiosInstance";
import { DataProfileUser } from "@/models/DataUser";

export const fetchProfileUser = async (): Promise<DataProfileUser> => {
  const response = await axiosInstance.get("/entreprise/profile");
  console.log(response.data.data);
  return response.data.data;
};
