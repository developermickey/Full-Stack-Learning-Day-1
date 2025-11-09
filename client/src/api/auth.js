import axios from "axios";
import { API_BASE_URL } from "./config";

const api = axios.create({
  baseURL: API_BASE_URL, // e.g. http://localhost:8001
  withCredentials: true,  // if using cookies
});

// Generic POST request
const handlePostRequest = async (url, values) => {
  try {
    const response = await api.post(url, values);
    return response.data; // ✅ must return .data
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    throw error.response?.data || { success: false, message: "Server Error" };
  }
};

// ✅ Must return the result
export const RegisterUser = async (data) => {
  return await handlePostRequest("/api/user/register", data);
};

// ✅ Example for login
export const LoginUser = async (data) => {
  return await handlePostRequest("/api/user/login", data);
};
