// // hooks/useContactData.ts
// import { useState } from "react";
// import { MOCK_CONTACTS } from "../constants/MockData";
// import { Contact } from "../types";

// // Dữ liệu fix cứng ban đầu
// let internalContacts: Contact[] = MOCK_CONTACTS;

// // Đây là một "giả-singleton" hook để giữ state khi chuyển tab
// // Trong app thật, bạn sẽ dùng Context, Zustand, Redux...
// export const useContactData = () => {
//   const [contacts, setContacts] = useState<Contact[]>(internalContacts);

//   const updateContact = (updatedContact: Contact) => {
//     internalContacts = internalContacts.map((c) =>
//       c.id === updatedContact.id ? updatedContact : c
//     );
//     setContacts(internalContacts);
//   };

//   const deleteContact = (id: string) => {
//     internalContacts = internalContacts.filter((c) => c.id !== id);
//     setContacts(internalContacts);
//   };

//   const addContact = (newContactData: Omit<Contact, "id" | "isBlocked">) => {
//     const newContact: Contact = {
//       ...newContactData,
//       id: Date.now().toString(),
//       isBlocked: false,
//     };
//     internalContacts = [newContact, ...internalContacts];
//     setContacts(internalContacts);
//   };

//   const toggleBlockStatus = (id: string) => {
//     const contact = internalContacts.find((c) => c.id === id);
//     if (contact) {
//       updateContact({ ...contact, isBlocked: !contact.isBlocked });
//     }
//   };

//   return {
//     contacts,
//     updateContact,
//     deleteContact,
//     addContact,
//     toggleBlockStatus,
//   };
// };








// hooks/useContactData.ts
import { useEffect, useState } from "react";
import { Alert,Platform } from "react-native";
import axios from "axios";
import { Contact, ContactFormData } from "../types";

// Cấu hình base URL backend (chạy trên máy thật hoặc emulator)
// const api = axios.create({
//   baseURL: "http://10.0.2.2:8080/api/v1/contacts", // Android Emulator
//   headers: { "Content-Type": "application/json" },
// });
// const api = axios.create({
//   baseURL: "http://localhost:8080/api/v1/contacts",
//   headers: { "Content-Type": "application/json" },
// });



// 🔹 Cấu hình baseURL tùy môi trường
let baseURL = "http://localhost:8080/api/v1/contacts";

if (Platform.OS === "android") {
  baseURL = "http://10.0.2.2:8080/api/v1/contacts"; // Android Emulator
} else if (Platform.OS === "ios") {
  baseURL = "http://localhost:8080/api/v1/contacts"; // iOS Simulator
} else if (Platform.OS === "web") {
  baseURL = "http://localhost:8080/api/v1/contacts"; // Expo Web
}

// 🔹 Tạo instance axios chung
const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

export const useContactData = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Lấy toàn bộ danh bạ
  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/");
      setContacts(res.data);
    } catch (err) {
      console.error("Lỗi khi tải danh bạ:", err);
      Alert.alert("Lỗi", "Không thể tải danh bạ từ máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Lấy danh sách bị chặn
  const fetchBlockedContacts = async () => {
    try {
      const res = await api.get("/blocked");
      return res.data;
    } catch (err) {
      console.error("Lỗi khi tải danh sách đen:", err);
      return [];
    }
  };

  // 🔹 Thêm mới liên hệ
  const addContact = async (data: ContactFormData) => {
    try {
      const res = await api.post("/", data);
      setContacts((prev) => [...prev, res.data]);
      Alert.alert("Thành công", "Đã thêm liên hệ mới!");
    } catch (err: any) {
      console.error("Lỗi khi thêm liên hệ:", err);
      Alert.alert(
        "Lỗi",
        err.response?.data?.message || "Không thể thêm liên hệ."
      );
    }
  };

  // 🔹 Cập nhật liên hệ
  const updateContact = async (id: string, data: ContactFormData) => {
    try {
      const res = await api.put(`/${id}`, data);
      setContacts((prev) =>
        prev.map((c) => (c.id === res.data.id ? res.data : c))
      );
      Alert.alert("Thành công", "Đã cập nhật liên hệ!");
    } catch (err: any) {
      console.error("Lỗi khi cập nhật:", err);
      Alert.alert("Lỗi", "Không thể cập nhật liên hệ.");
    }
  };

  // 🔹 Xóa liên hệ
  const deleteContact = async (id: string) => {
    try {
      await api.delete(`/${id}`);
      setContacts((prev) => prev.filter((c) => c.id !== id));
      Alert.alert("Thành công", "Đã xóa liên hệ!");
    } catch (err) {
      console.error("Lỗi khi xóa:", err);
      Alert.alert("Lỗi", "Không thể xóa liên hệ.");
    }
  };

  // 🔹 Chặn / Bỏ chặn liên hệ
  const toggleBlockStatus = async (id: string) => {
    try {
      const res = await api.patch(`/${id}/toggle-block`);
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? res.data : c))
      );
    } catch (err) {
      console.error("Lỗi khi toggle:", err);
      Alert.alert("Lỗi", "Không thể thay đổi trạng thái chặn.");
    }
  };

  // 🔹 Lấy chi tiết 1 liên hệ
  const getContactById = async (id: string) => {
    try {
      const res = await api.get(`/${id}`);
      return res.data;
    } catch (err) {
      console.error("Lỗi khi lấy chi tiết:", err);
      return null;
    }
  };

  // Tải dữ liệu ban đầu
  useEffect(() => {
    fetchContacts();
  }, []);

  return {
    contacts,
    loading,
    fetchContacts,
    fetchBlockedContacts,
    addContact,
    updateContact,
    deleteContact,
    toggleBlockStatus,
    getContactById,
  };
};
