import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:3001" : "/";

export const useAuthStore = create((set,get) => ({
  isLogin: false,
  isSigningUp: false,
  authUser: null,
   isCheckingAuth: true,

    checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      //setting the authUser value to the user that we are getting from the backend.
      set({ authUser: res.data });
    } catch (error) {
      console.log("Error in checkAuth:", error);
      set({ authUser: null }); 
    } finally {
      set({ isCheckingAuth: false });
    }
  },

   signup: async (data) => {
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      set({ authUser: res.data });
      toast.success("Account created successfully");
    
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      // set({ isSigningUp: false });
    }
  },

  login: async (data) => {
     set({ isLogin: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authUser: res.data });
      toast.success("Logged in successfully");

    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isLogin: false });
    }
  },
logout: async () => {
  try {
    await axiosInstance.post("/auth/logout"); // or GET depending on your backend
  } catch (error) {
    console.error("Logout failed:", error);
    toast.error("Logout failed");
  } finally {
    set({
      isLogin: false,
      isSigningUp: false,
      authUser: null,
      isCheckingAuth: true
    });
    toast.success("Logged out successfully");
  }
}

}));