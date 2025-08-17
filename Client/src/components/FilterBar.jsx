// components/FilterBar.jsx
import React from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import { Search, Filter, X } from 'lucide-react';

const FilterBar = () => {
  const { filters, setFilters, fetchKanbanData } = useApplicationStore();

  const handleSearchChange = (e) => {
    const newSearch = e.target.value;
    setFilters({ search: newSearch });
    
    // Debounce search
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      fetchKanbanData();
    }, 500);
  };

  const handleRoleChange = (e) => {
    setFilters({ role: e.target.value });
    fetchKanbanData();
  };

  const clearFilters = () => {
    setFilters({ role: 'all', search: '' });
    fetchKanbanData();
  };

  return (
   <div className="bg-gray-900/20 backdrop-blur-sm border-b border-white/5 mb-4">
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
  );
};

export default FilterBar;
