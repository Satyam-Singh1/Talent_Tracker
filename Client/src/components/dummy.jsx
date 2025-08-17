import React, { useState } from 'react';
import { Plus, BarChart3, Kanban, Building2, Users, TrendingUp, Zap, Filter, Search, Bell, Settings, Sun, Moon, User, Activity } from 'lucide-react';

const HomePage = () => {
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('kanban');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for demonstration
  const counts = {
    total: 247,
    applied: 89,
    interview: 32,
    offer: 15,
    rejected: 111
  };

  const handleCreateApplication = () => {
    setShowModal(true);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-cyan-500/20 border-b-cyan-500 rounded-full animate-spin animate-reverse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/4 left-3/4 w-64 h-64 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 rounded-full blur-2xl animate-ping"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="bg-gray-900/40 backdrop-blur-xl border-b border-white/10 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              {/* Brand & Stats */}
              <div className="flex items-center space-x-8">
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
                    <p className="text-purple-300/80 text-sm font-medium">Dashboard</p>
                  </div>
                </div>

                {/* Quick Stats */}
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

              {/* Actions */}
              <div className="flex items-center space-x-4">
                {/* Tab Switcher */}
                <div className="flex bg-gray-800/50 rounded-2xl p-1 border border-gray-700/50">
                  <button
                    onClick={() => setActiveTab('kanban')}
                    className={`flex items-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      activeTab === 'kanban'
                        ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Kanban className="w-4 h-4 mr-2" />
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

                {/* Action Buttons */}
                <div className="flex items-center space-x-3">
                  {/* Dark Mode Toggle */}
                  <button
                    onClick={toggleDarkMode}
                    className="p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-xl border border-gray-600/50 transition-all group"
                  >
                    {isDarkMode ? (
                      <Sun className="w-5 h-5 text-yellow-400 group-hover:rotate-90 transition-transform duration-300" />
                    ) : (
                      <Moon className="w-5 h-5 text-purple-400 group-hover:-rotate-12 transition-transform duration-300" />
                    )}
                  </button>

                  {/* Notifications */}
                  <button className="relative p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-xl border border-gray-600/50 transition-all group">
                    <Bell className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-pulse"></div>
                  </button>

                  {/* Add Application Button */}
                  <button
                    onClick={handleCreateApplication}
                    className="relative px-6 py-3 group overflow-hidden rounded-xl"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl opacity-90 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl blur group-hover:blur-md transition-all"></div>
                    <span className="relative z-10 flex items-center space-x-2 text-white font-semibold">
                      <Plus className="w-4 h-4" />
                      <span>Add Application</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar - Show only on Kanban tab */}
        {activeTab === 'kanban' && (
          <div className="bg-gray-900/20 backdrop-blur-sm border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Search */}
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3" />
                    <input
                      type="text"
                      placeholder="Search applications..."
                      className="pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-sm w-80"
                    />
                  </div>

                  {/* Filter Button */}
                  <button className="flex items-center space-x-2 px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-gray-400 hover:text-white hover:border-gray-500/50 transition-all">
                    <Filter className="w-4 h-4" />
                    <span>Filters</span>
                  </button>
                </div>

                {/* View Options */}
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <span>View:</span>
                  <button className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-lg border border-purple-500/30">
                    All
                  </button>
                  <button className="px-3 py-1 hover:bg-gray-700/50 text-gray-400 hover:text-white rounded-lg transition-all">
                    Recent
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'kanban' ? (
          /* Kanban Board Placeholder */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Applied Column */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Applied</h3>
                  <div className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium border border-blue-500/30">
                    {counts.applied}
                  </div>
                </div>
                <div className="space-y-3">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="p-4 bg-gray-800/30 rounded-xl border border-gray-700/30 hover:border-blue-500/30 transition-colors cursor-pointer">
                      <h4 className="text-white font-medium mb-1">Software Engineer</h4>
                      <p className="text-gray-400 text-sm mb-2">Google Inc.</p>
                      <div className="flex items-center space-x-2 text-xs">
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded border border-green-500/30">Remote</span>
                        <span className="text-gray-500">2 days ago</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interview Column */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Interview</h3>
                  <div className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm font-medium border border-purple-500/30">
                    {counts.interview}
                  </div>
                </div>
                <div className="space-y-3">
                  {[1, 2].map((item) => (
                    <div key={item} className="p-4 bg-gray-800/30 rounded-xl border border-gray-700/30 hover:border-purple-500/30 transition-colors cursor-pointer">
                      <h4 className="text-white font-medium mb-1">Frontend Developer</h4>
                      <p className="text-gray-400 text-sm mb-2">Meta</p>
                      <div className="flex items-center space-x-2 text-xs">
                        <span className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded border border-orange-500/30">On-site</span>
                        <span className="text-gray-500">5 days ago</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Offer Column */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Offer</h3>
                  <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium border border-green-500/30">
                    {counts.offer}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="p-4 bg-gray-800/30 rounded-xl border border-gray-700/30 hover:border-green-500/30 transition-colors cursor-pointer">
                    <h4 className="text-white font-medium mb-1">Senior Developer</h4>
                    <p className="text-gray-400 text-sm mb-2">Amazon</p>
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded border border-green-500/30">Remote</span>
                      <span className="text-gray-500">1 week ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Rejected Column */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-pink-600/20 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Rejected</h3>
                  <div className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-medium border border-red-500/30">
                    {counts.rejected}
                  </div>
                </div>
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="p-4 bg-gray-800/30 rounded-xl border border-gray-700/30 hover:border-red-500/30 transition-colors cursor-pointer">
                      <h4 className="text-white font-medium mb-1">Backend Engineer</h4>
                      <p className="text-gray-400 text-sm mb-2">Netflix</p>
                      <div className="flex items-center space-x-2 text-xs">
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded border border-blue-500/30">Hybrid</span>
                        <span className="text-gray-500">2 weeks ago</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Analytics Dashboard Placeholder */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Stats Cards */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-6">
              {[
                { title: 'Total Applications', value: counts.total, color: 'purple', icon: Activity },
                { title: 'Success Rate', value: '12.5%', color: 'green', icon: TrendingUp },
                { title: 'Avg. Response Time', value: '3.2 days', color: 'blue', icon: Zap },
                { title: 'Active Interviews', value: counts.interview, color: 'cyan', icon: Users }
              ].map((stat, index) => (
                <div key={index} className="relative group">
                  <div className={`absolute -inset-1 bg-gradient-to-r from-${stat.color}-600/20 to-${stat.color}-400/20 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity`}></div>
                  <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">{stat.title}</p>
                        <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                      </div>
                      <div className={`p-3 bg-${stat.color}-500/20 rounded-xl border border-${stat.color}-500/30`}>
                        <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Chart Placeholder */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-white/10 h-full">
                <h3 className="text-lg font-semibold text-white mb-4">Application Trends</h3>
                <div className="h-40 flex items-center justify-center border-2 border-dashed border-gray-600 rounded-lg">
                  <p className="text-gray-400">Chart Component</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal Placeholder */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/50 via-cyan-600/50 to-purple-600/50 rounded-3xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative bg-gray-900/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-md w-full">
              <h2 className="text-2xl font-bold text-white mb-4">Add New Application</h2>
              <p className="text-gray-400 mb-6">Application form would go here...</p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 bg-gray-800/50 text-white rounded-xl border border-gray-600/50 hover:bg-gray-700/50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;