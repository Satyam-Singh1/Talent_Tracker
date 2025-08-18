import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:3001" : "/";

export const useAuthStore = create((set,get) => ({
  isLogin: false,
  isSigningUp: false,
  isLoggingOut: false, 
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
    set({ isLoggingOut: true });
    try {
      await axiosInstance.post("/auth/logout");
      set({
        authUser: null,
        isLogin: false,
        isSigningUp: false,
        isLoggingOut: false,
        isCheckingAuth: false
      });

      // Show success message
      toast.success("Logged out successfully");

    } catch (error) {
      console.log("Error in logout:", error);
      set({
        authUser: null,
        isLogin: false,
        isSigningUp: false,
        isLoggingOut: false,
        isCheckingAuth: false
      });

      // Show appropriate message
      if (error.response?.status === 401) {
        toast.success("Logged out successfully");
      } else {
        toast.error("Logout failed, but you've been logged out locally");
      }
    }
  },

}));