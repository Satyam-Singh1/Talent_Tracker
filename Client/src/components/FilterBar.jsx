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

  const handleExperienceChange = (e) => {
    setFilters({ experience: e.target.value });
    fetchKanbanData();
  };

  const clearFilters = () => {
    setFilters({ role: 'all', search: '', experience: 'all' });
    fetchKanbanData();
  };

  const hasActiveFilters = () => {
    return filters.search || 
           (filters.role && filters.role !== 'all') || 
           (filters.experience && filters.experience !== 'all');
  };

  return (
    <div className="bg-gray-900/20 backdrop-blur-sm border-b border-white/5 mb-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            {/* Search */}
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3" />
              <input
                type="text"
                placeholder="Search applications..."
                value={filters.search || ''}
                onChange={handleSearchChange}
                className="pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-sm w-full sm:w-80"
              />
              {filters.search && (
                <button
                  onClick={() => {
                    setFilters({ search: '' });
                    fetchKanbanData();
                  }}
                  className="absolute right-4 top-3 text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex space-x-3">
              {/* Role Filter */}
              <select
                value={filters.role || 'all'}
                onChange={handleRoleChange}
                className="px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-gray-300 hover:border-gray-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all min-w-[120px]"
              >
                <option value="all">All Roles</option>
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
                <option value="fullstack">Fullstack</option>
                <option value="design">Design</option>
                <option value="product manager">Product Manager</option>
                <option value="data scientist">Data Scientist</option>
                <option value="devops">DevOps</option>
                <option value="mobile">Mobile</option>
              </select>

              {/* Experience Filter */}
              <select
                value={filters.experience || 'all'}
                onChange={handleExperienceChange}
                className="px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-gray-300 hover:border-gray-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all min-w-[140px]"
              >
                <option value="all">All Experience</option>
                <option value="0-1">0-1 years</option>
                <option value="2-3">2-3 years</option>
                <option value="4-5">4-5 years</option>
                <option value="6-8">6-8 years</option>
                <option value="9-12">9-12 years</option>
                <option value="13+">13+ years</option>
              </select>

              {/* Clear Filters Button */}
              {hasActiveFilters() && (
                <button
                  onClick={clearFilters}
                  className="px-4 py-3 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500/30 hover:text-red-300 transition-all flex items-center space-x-2"
                >
                  <X className="w-4 h-4" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* View Options and Filter Count */}
          <div className="flex items-center justify-between sm:justify-end space-x-4">
            {/* Active Filters Count */}
            {hasActiveFilters() && (
              <div className="flex items-center space-x-2 text-sm text-purple-400">
                <Filter className="w-4 h-4" />
                <span>
                  {[
                    filters.search && 'Search',
                    filters.role && filters.role !== 'all' && 'Role',
                    filters.experience && filters.experience !== 'all' && 'Experience'
                  ].filter(Boolean).join(', ')} active
                </span>
              </div>
            )}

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
    </div>
  );
};

export default FilterBar;