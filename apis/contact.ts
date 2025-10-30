import axiosInstance from "@/utils/api"

export const getAllContacts = async () => {
    const response = await axiosInstance.get("/contacts");
    console.log(response.data)
    return response.data;
}