// // utils/api.ts
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://192.168.1.219:8080/api/v1", // localhost cho Android emulator
  headers: { "Content-Type": "application/json" },
});

export default axiosInstance;





// // utils/api.ts
// import axios from "axios";
// import { Platform } from "react-native";

// let baseURL = "http://localhost:8080/api/v1/contacts";

// if (Platform.OS === "android") {
//   baseURL = "http://10.0.2.2:8080/api/v1/contacts"; // emulator
// } else if (Platform.OS === "ios") {
//   baseURL = "http://localhost:8080/api/v1/contacts"; // iOS simulator
// } else if (Platform.OS === "web") {
//   baseURL = "http://localhost:8080/api/v1/contacts"; // chạy trên web
// }

// export default axios.create({
//   baseURL,
//   headers: { "Content-Type": "application/json" },
// });
