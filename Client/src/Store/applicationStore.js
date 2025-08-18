import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useApplicationStore = create((set, get) => ({
  applications: [],
  kanbanData: {
    Applied: [],
    Interview: [],
    Offer: [],
    Rejected: []
  },
  counts: {
    Applied: 0,
    Interview: 0,
    Offer: 0,
    Rejected: 0,
    total: 0
  },
  analytics: null,
  isLoading: false,
  isCreating: false,
 filters: {
  role: 'all',
  search: '',
  experience: 'all' 
},

  // Set filters
  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } });
  },

  // Fetch Kanban data
fetchKanbanData: async () => {
  set({ isLoading: true });
  try {
    const { role, search, experience } = get().filters;
    const params = new URLSearchParams();
    if (role !== 'all') params.append('role', role);
    if (search) params.append('search', search);
    if (experience !== 'all') params.append('experience', experience);  // Add this

    const res = await axiosInstance.get(`/applications/kanban?${params}`);
    set({ 
      kanbanData: res.data.kanbanData, 
      counts: res.data.counts 
    });
  } catch (error) {
    console.error("Error fetching kanban data:", error);
    toast.error("Failed to fetch applications");
  } finally {
    set({ isLoading: false });
  }
},

  // Fetch all applications
fetchAllApplications: async () => {
  set({ isLoading: true });
  try {
    const { role, search, experience } = get().filters;
    const params = new URLSearchParams();
    if (role !== 'all') params.append('role', role);
    if (search) params.append('search', search);
    if (experience !== 'all') params.append('experience', experience);  // Add this

    const res = await axiosInstance.get(`/applications?${params}`);
    set({ applications: res.data });
  } catch (error) {
    console.error("Error fetching applications:", error);
    toast.error("Failed to fetch applications");
  } finally {
    set({ isLoading: false });
  }
},

  // Create new application
  createApplication: async (applicationData) => {
    set({ isCreating: true });
    try {
      const res = await axiosInstance.post("/applications", applicationData);
      
      // Update kanban data
      const currentKanban = get().kanbanData;
      const newKanban = {
        ...currentKanban,
        [res.data.status]: [...currentKanban[res.data.status], res.data]
      };
      
      // Update counts
      const newCounts = {
        ...get().counts,
        [res.data.status]: get().counts[res.data.status] + 1,
        total: get().counts.total + 1
      };

      set({ 
        kanbanData: newKanban,
        counts: newCounts
      });
      
      toast.success("Application created successfully!");
      return res.data;
    } catch (error) {
      console.error("Error creating application:", error);
      toast.error(error.response?.data?.message || "Failed to create application");
      throw error;
    } finally {
      set({ isCreating: false });
    }
  },

  // Update application status (for drag & drop)
  updateApplicationStatus: async (applicationId, newStatus) => {
    try {
      const res = await axiosInstance.patch(`/applications/${applicationId}/status`, {
        status: newStatus
      });

      // Find the application in current kanban data
      const currentKanban = get().kanbanData;
      let updatedApplication = null;
      let oldStatus = null;

      // Find and remove from old status
      Object.keys(currentKanban).forEach(status => {
        const appIndex = currentKanban[status].findIndex(app => app._id === applicationId);
        if (appIndex !== -1) {
          updatedApplication = currentKanban[status][appIndex];
          oldStatus = status;
          currentKanban[status].splice(appIndex, 1);
        }
      });

      if (updatedApplication && oldStatus) {
        // Update the application status and add to new status
        updatedApplication.status = newStatus;
        currentKanban[newStatus].push(updatedApplication);

        // Update counts
        const newCounts = {
          ...get().counts,
          [oldStatus]: get().counts[oldStatus] - 1,
          [newStatus]: get().counts[newStatus] + 1
        };

        set({ 
          kanbanData: { ...currentKanban },
          counts: newCounts
        });

        toast.success(`Application moved to ${newStatus}`);
      }

      return res.data;
    } catch (error) {
      console.error("Error updating application status:", error);
      toast.error("Failed to update application status");
      // Refresh kanban data on error
      get().fetchKanbanData();
      throw error;
    }
  },

  // Update application
  updateApplication: async (applicationId, updateData) => {
    try {
      const res = await axiosInstance.put(`/applications/${applicationId}`, updateData);
      
      // Update in kanban data
      const currentKanban = get().kanbanData;
      Object.keys(currentKanban).forEach(status => {
        const appIndex = currentKanban[status].findIndex(app => app._id === applicationId);
        if (appIndex !== -1) {
          currentKanban[status][appIndex] = res.data;
        }
      });

      set({ kanbanData: { ...currentKanban } });
      toast.success("Application updated successfully!");
      return res.data;
    } catch (error) {
      console.error("Error updating application:", error);
      toast.error(error.response?.data?.message || "Failed to update application");
      throw error;
    }
  },

  // Delete application
  deleteApplication: async (applicationId) => {
    try {
      await axiosInstance.delete(`/applications/${applicationId}`);
      
      // Remove from kanban data
      const currentKanban = get().kanbanData;
      let removedFromStatus = null;

      Object.keys(currentKanban).forEach(status => {
        const appIndex = currentKanban[status].findIndex(app => app._id === applicationId);
        if (appIndex !== -1) {
          currentKanban[status].splice(appIndex, 1);
          removedFromStatus = status;
        }
      });

      // Update counts
      if (removedFromStatus) {
        const newCounts = {
          ...get().counts,
          [removedFromStatus]: get().counts[removedFromStatus] - 1,
          total: get().counts.total - 1
        };

        set({ 
          kanbanData: { ...currentKanban },
          counts: newCounts
        });
      }

      toast.success("Application deleted successfully!");
    } catch (error) {
      console.error("Error deleting application:", error);
      toast.error("Failed to delete application");
      throw error;
    }
  },

  // Fetch analytics data
  fetchAnalytics: async () => {
    try {
      const res = await axiosInstance.get("/analytics/dashboard");
      set({ analytics: res.data });
    } catch (error) {
      console.error("Error fetching analytics:", error);
      toast.error("Failed to fetch analytics");
    }
  },

  // Clear store (for logout)
clearStore: () => {
  set({
    applications: [],
    kanbanData: {
      Applied: [],
      Interview: [],
      Offer: [],
      Rejected: []
    },
    counts: {
      Applied: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
      total: 0
    },
    analytics: null,
    filters: {
      role: 'all',
      search: '',
      experience: 'all'  // Add this
    }
  });
}
}));