import React from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import { Search, Filter, X, ChevronDown } from 'lucide-react';

const FilterBar = ({ isDarkMode = true }) => {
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

  // Theme-aware classes
  const getThemeClasses = () => {
    if (isDarkMode) {
      return {
        container: "bg-gray-900/20 backdrop-blur-sm border-b border-white/5",
        searchInput: "pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-sm w-full sm:w-80",
        searchIcon: "w-5 h-5 text-gray-400 absolute left-4 top-3",
        clearSearchBtn: "absolute right-4 top-3 text-gray-400 hover:text-white transition-colors",
        dropdownContainer: "relative",
        dropdown: "appearance-none px-4 py-3 pr-10 bg-gray-800/50 border border-gray-600/50 rounded-xl text-gray-300 hover:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500/50 transition-all cursor-pointer backdrop-blur-sm",
        dropdownIcon: "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none",
        clearFiltersBtn: "px-4 py-3 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500/30 hover:text-red-300 hover:border-red-500/50 transition-all flex items-center space-x-2 backdrop-blur-sm",
        filterCount: "flex items-center space-x-2 text-sm text-purple-400",
        viewButtons: {
          active: "px-3 py-1 bg-purple-500/20 text-purple-400 rounded-lg border border-purple-500/30 transition-all",
          inactive: "px-3 py-1 hover:bg-gray-700/50 text-gray-400 hover:text-white rounded-lg transition-all"
        },
        viewText: "text-sm text-gray-400"
      };
    } else {
      return {
        container: "bg-white/30 backdrop-blur-sm border-b border-gray-200/50 shadow-sm",
        searchInput: "pl-12 pr-4 py-3 bg-white/70 border border-gray-300/50 rounded-xl text-gray-900 placeholder-gray-500 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-sm w-full sm:w-80 shadow-sm",
        searchIcon: "w-5 h-5 text-gray-500 absolute left-4 top-3",
        clearSearchBtn: "absolute right-4 top-3 text-gray-500 hover:text-gray-700 transition-colors",
        dropdownContainer: "relative",
        dropdown: "appearance-none px-4 py-3 pr-10 bg-white/70 border border-gray-300/50 rounded-xl text-gray-700 hover:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500/50 transition-all cursor-pointer backdrop-blur-sm shadow-sm",
        dropdownIcon: "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none",
        clearFiltersBtn: "px-4 py-3 bg-red-50/70 text-red-600 border border-red-300/50 rounded-xl hover:bg-red-100/70 hover:text-red-700 hover:border-red-400/50 transition-all flex items-center space-x-2 backdrop-blur-sm shadow-sm",
        filterCount: "flex items-center space-x-2 text-sm text-purple-600",
        viewButtons: {
          active: "px-3 py-1 bg-purple-100/70 text-purple-700 rounded-lg border border-purple-300/50 transition-all shadow-sm",
          inactive: "px-3 py-1 hover:bg-gray-100/70 text-gray-600 hover:text-gray-800 rounded-lg transition-all"
        },
        viewText: "text-sm text-gray-600"
      };
    }
  };

  const theme = getThemeClasses();

  return (
    <div className={`${theme.container} mb-5`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            {/* Search */}
            <div className="relative">
              <Search className={theme.searchIcon} />
              <input
                type="text"
                placeholder="Search applications..."
                value={filters.search || ''}
                onChange={handleSearchChange}
                className={theme.searchInput}
              />
              {filters.search && (
                <button
                  onClick={() => {
                    setFilters({ search: '' });
                    fetchKanbanData();
                  }}
                  className={theme.clearSearchBtn}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex space-x-3 ">
              {/* Role Filter */}
              <div className={theme.dropdownContainer}>
                <select
                  value={filters.role || 'all'}
                  onChange={handleRoleChange}
                  className={`${theme.dropdown} min-w-[120px]`}
                  style={{ backgroundImage: 'none' }}
                >
                  <option value="all">All Roles</option>
                  <option value="frontend">Frontend Developer</option>
                  <option value="backend">Backend Developer</option>
                  <option value="fullstack">Fullstack Developer</option>
                  <option value="design">Design</option>
                  <option value="product manager">Product Manager</option>
                  <option value="data scientist">Data Scientist</option>
                  <option value="devops">DevOps</option>
                </select>
                <ChevronDown className={`w-4 h-4 ${theme.dropdownIcon}`} />
              </div>

              {/* Experience Filter */}
              <div className={theme.dropdownContainer}>
                <select
                  value={filters.experience || 'all'}
                  onChange={handleExperienceChange}
                  className={`${theme.dropdown} min-w-[140px]`}
                  style={{ backgroundImage: 'none'}}
                >
                  <option value="all">All Experience</option>
                  <option value="0-1">0-1 years</option>
                  <option value="2-3">2-3 years</option>
                  <option value="4-5">4-5 years</option>
                  <option value="6-8">6-8 years</option>
                  <option value="9-12">9-12 years</option>
                  <option value="13+">13+ years</option>
                </select>
                <ChevronDown className={`w-4 h-4 ${theme.dropdownIcon}`} />
              </div>

              {/* Clear Filters Button */}
              {hasActiveFilters() && (
                <button
                  onClick={clearFilters}
                  className={theme.clearFiltersBtn}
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
              <div className={theme.filterCount}>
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
            <div className={`flex items-center space-x-2 ${theme.viewText}`}>
              <span>View:</span>
              <button className={theme.viewButtons.active}>
                All
              </button>
              <button className={theme.viewButtons.inactive}>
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