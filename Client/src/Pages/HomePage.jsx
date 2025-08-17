// Pages/HomePage.jsx
import React, { useEffect, useState } from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import KanbanBoard from '../components/KanbanBoard';
import ApplicationModal from '../components/ApplicationModal';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import FilterBar from '../components/FilterBar';
import { Plus, BarChart3, LayoutPanelLeft, Building2, LogOut, Activity,TrendingUp } from 'lucide-react';

import { Loader } from 'lucide-react';
import { useAuthStore } from '../Store/authStore';

const HomePage = () => {
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('kanban');
  
  const { 
    fetchKanbanData, 
    fetchAnalytics, 
    isLoading, 
    counts 
  } = useApplicationStore();

  const { logout } = useAuthStore();

  useEffect(() => {
    fetchKanbanData();
    fetchAnalytics();
  }, [fetchKanbanData, fetchAnalytics]);

  const handleCreateApplication = () => {
    setShowModal(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center space-y-4">
          <Loader className="size-12 animate-spin text-purple-400" />
          <p className="text-gray-300">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-x-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-ping"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="backdrop-blur-xl bg-gray-900/40 border-b border-white/10 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              {/* Left side - Brand & Stats */}
              <div className="flex items-center space-x-8">
                {/* Brand */}
                <div className="flex items-center space-x-4 group">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative bg-gradient-to-r from-purple-500 to-cyan-500 p-3 rounded-2xl border border-white/10">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      TalentTracker
                    </h1>
                    <p className="text-purple-300/80 text-sm">
                      Total Applications: <span className="font-semibold text-white">{counts.total}</span>
                    </p>
                  </div>
                </div>
                <div className="hidden md:flex items-center space-x-6">
                                  <div className="flex items-center space-x-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
                                    <Activity className="w-4 h-4 text-purple-400" />
                                    <span className="text-white font-semibold">{counts.total}</span>
                                    <span className="text-gray-400 text-sm">Total</span>
                                  </div>
                                  <div className="flex items-center space-x-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
                                    <TrendingUp className="w-4 h-4 text-green-400" />
                                    <span className="text-white font-semibold">{counts.interview}</span>
                                    <span className="text-gray-400 text-sm">Active</span>
                                  </div>
                                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Tab Switcher */}
                <div className="flex bg-gray-800/50 backdrop-blur-sm rounded-2xl p-1 border border-gray-700/50">
                  <button
                    onClick={() => setActiveTab('kanban')}
                    className={`flex items-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      activeTab === 'kanban' 
                        ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <LayoutPanelLeft className="w-4 h-4 mr-2" />
                    Kanban
                  </button>
                  <button
                    onClick={() => setActiveTab('analytics')}
                    className={`flex items-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      activeTab === 'analytics' 
                        ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </button>
                </div>

                {/* Add New Button */}
                <button
                  onClick={handleCreateApplication}
                  className="relative group overflow-hidden px-6 py-3 rounded-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl opacity-90 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl blur group-hover:blur-md transition-all"></div>
                  <span className="relative z-10 flex items-center space-x-2 text-white font-semibold">
                    <Plus className="w-4 h-4" />
                    <span>Add Application</span>
                  </span>
                </button>

                {/* Logout Button */}
                <button
                  onClick={logout}
                  className="p-3 text-gray-400 hover:text-white transition-colors hover:bg-gray-800/50 rounded-xl border border-gray-700/50"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters - Show only on Kanban tab */}
        {activeTab === 'kanban' && <FilterBar />}

        {/* Main Content */}
        {activeTab === 'kanban' ? <KanbanBoard /> : <AnalyticsDashboard />}
      </div>

      {/* Application Modal */}
      {showModal && (
        <ApplicationModal
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default HomePage;