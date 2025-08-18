// Pages/HomePage.jsx
import React, { useEffect, useState } from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import KanbanBoard from '../components/KanbanBoard';
import ApplicationModal from '../components/ApplicationModal';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import FilterBar from '../components/FilterBar';
import { Plus, BarChart3, LayoutPanelLeft, Building2, LogOut, Activity, TrendingUp, Sun, Moon, Bell } from 'lucide-react';
import { Loader } from 'lucide-react';
import { useAuthStore } from '../Store/authStore';

const HomePage = () => {
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('kanban');
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  const { 
    fetchKanbanData, 
    fetchAnalytics, 
    isLoading, 
    counts,
  } = useApplicationStore();

  const { logout } = useAuthStore();

  // Theme toggle function
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    fetchKanbanData();
    fetchAnalytics();
  }, [fetchKanbanData, fetchAnalytics]);

  const handleCreateApplication = () => {
    setShowModal(true);
  };

  // Theme-aware classes
  const getThemeClasses = () => {
    if (isDarkMode) {
      return {
        background: "min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900",
        header: "backdrop-blur-xl bg-gray-900/40 border-b border-white/10",
        text: {
          primary: "text-white",
          secondary: "text-gray-300",
          muted: "text-gray-400"
        },
        card: "bg-white/5 border-white/10",
        button: {
          primary: "bg-gradient-to-r from-purple-600 to-cyan-600",
          secondary: "bg-gray-800/50 border-gray-700/50 text-gray-400 hover:text-white"
        }
      };
    } else {
      return {
        // background: "min-h-screen bg-gradient-to-br from-cyan-100 via-sky-200 to-indigo-100",
        // background: "min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100",
// background: "min-h-screen bg-gradient-to-br from-emerald-100 via-teal-100 to-lime-100",
// background: "min-h-screen bg-gradient-to-br from-rose-100 via-pink-200 to-fuchsia-100",
// background: "min-h-screen bg-gradient-to-br from-fuchsia-100 via-violet-200 to-sky-100",

        background: "min-h-screen bg-gradient-to-br from-gray-50 via-violet to-gray-100",
        header: "backdrop-blur-xl bg-white/80 border-b border-gray-200/50 shadow-lg",
        text: {
          primary: "text-gray-900",
          secondary: "text-gray-700",
          muted: "text-gray-500"
        },
        card: "bg-white/70 border-gray-200/50",
        button: {
          primary: "bg-gradient-to-r from-purple-600 to-cyan-600",
          secondary: "bg-gray-100/50 border-gray-300/50 text-gray-600 hover:text-gray-900"
        }
      };
    }
  };

  const theme = getThemeClasses();

  if (isLoading) {
    return (
      <div className={`${theme.background} flex items-center justify-center relative overflow-hidden`}>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute -top-40 -right-40 w-80 h-80 ${
            isDarkMode 
              ? 'bg-gradient-to-br from-purple-500/20 to-cyan-500/20' 
              : 'bg-gradient-to-br from-purple-300/30 to-cyan-300/30'
          } rounded-full blur-3xl animate-pulse`}></div>
          <div className={`absolute -bottom-40 -left-40 w-80 h-80 ${
            isDarkMode 
              ? 'bg-gradient-to-tr from-blue-500/20 to-pink-500/20' 
              : 'bg-gradient-to-tr from-blue-300/30 to-pink-300/30'
          } rounded-full blur-3xl animate-pulse delay-1000`}></div>
        </div>
        <div className="relative z-10 flex flex-col items-center space-y-4">
          <Loader className={`size-12 animate-spin ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
          <p className={theme.text.secondary}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${theme.background} relative overflow-x-hidden`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-80 h-80 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-purple-500/20 to-cyan-500/20' 
            : 'bg-gradient-to-br from-purple-300/30 to-cyan-300/30'
        } rounded-full blur-3xl animate-pulse`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 ${
          isDarkMode 
            ? 'bg-gradient-to-tr from-blue-500/20 to-pink-500/20' 
            : 'bg-gradient-to-tr from-blue-300/30 to-pink-300/30'
        } rounded-full blur-3xl animate-pulse delay-1000`}></div>
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 ${
          isDarkMode 
            ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10' 
            : 'bg-gradient-to-r from-indigo-300/20 to-purple-300/20'
        } rounded-full blur-3xl animate-ping`}></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className={`${theme.header} shadow-2xl`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              {/* Left side - Brand & Stats */}
              <div className="flex items-center space-x-8">
                {/* Brand */}
                <div className="flex items-center space-x-4 group">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                    <div className={`relative bg-gradient-to-r from-purple-500 to-cyan-500 p-3 rounded-2xl ${
                      isDarkMode ? 'border-white/10' : 'border-white/20'
                    } border`}>
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className={`text-2xl font-bold ${
                      isDarkMode 
                        ? 'bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent' 
                        : 'bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent'
                    }`}>
                      TalentTracker
                    </h1>
                    <p className={`text-sm ${
                      isDarkMode ? 'text-purple-300/80' : 'text-purple-600/80'
                    }`}>
                      Total Applications: <span className={`font-semibold ${theme.text.primary}`}>{counts.total}</span>
                    </p>
                 
                  </div>
                </div>
                <div className="hidden md:flex items-center space-x-6">
                  <div className={`flex items-center space-x-2 px-4 py-2 ${theme.card} rounded-xl border`}>
                    <Activity className={`w-4 h-4 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                    <span className={`${theme.text.primary} font-semibold`}>{counts.total}</span>
                    <span className={`${theme.text.muted} text-sm`}>Total</span>
                  </div>
                  <div className={`flex items-center space-x-2 px-4 py-2 ${theme.card} rounded-xl border`}>
                    <TrendingUp className={`w-4 h-4 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
                    <span className={`${theme.text.primary} font-semibold`}>{counts.Interview}</span>
                    <span className={`${theme.text.muted} text-sm`}>Active</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Tab Switcher */}
                <div className={`flex ${
                  isDarkMode ? 'bg-gray-800/50' : 'bg-gray-100/50'
                } backdrop-blur-sm rounded-2xl p-1 border ${
                  isDarkMode ? 'border-gray-700/50' : 'border-gray-300/50'
                }`}>
                  <button
                    onClick={() => setActiveTab('kanban')}
                    className={`flex items-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      activeTab === 'kanban' 
                        ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25' 
                        : `${theme.text.muted} hover:${theme.text.primary.replace('text-', 'text-')}`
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
                        : `${theme.text.muted} hover:${theme.text.primary.replace('text-', 'text-')}`
                    }`}
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </button>
                </div>

                {/* Theme Toggle Button */}
                <button
                  onClick={toggleDarkMode}
                  className={`p-3 transition-all duration-300 rounded-xl border ${theme.button.secondary} hover:scale-105`}
                  title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                >
                  {isDarkMode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </button>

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
                  className={`p-3 transition-colors rounded-xl border ${theme.button.secondary}`}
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