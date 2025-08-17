import React, { useEffect } from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { 
  Users, TrendingUp, Award, Target, Activity, Zap, Eye, Calendar, ArrowUp, ArrowDown 
} from 'lucide-react';

const AnalyticsDashboard = () => {
  const { analytics, fetchAnalytics, counts, isLoading } = useApplicationStore();

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  if (isLoading || !analytics) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-12 h-12 border-4 border-cyan-500/20 border-b-cyan-500 rounded-full animate-spin animate-reverse"></div>
        </div>
      </div>
    );
  }

  // ✅ Prepare dynamic chart data
  const statusData = analytics.statusDistribution.map(item => ({
    name: item._id,
    value: item.count
  }));

  const roleData = analytics.roleDistribution.slice(0, 8).map(item => ({
    name: item._id,
    applications: item.count
  }));

  const colors = ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#6366F1', '#84CC16'];

  // ✅ Reuse StatCard
  const StatCard = ({ title, value, icon: Icon, gradient, trend, trendValue }) => (
    <div className="relative group">
      <div className={`absolute -inset-1 bg-gradient-to-r ${gradient} rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity`}></div>
      <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-white/10 group-hover:border-white/20 transition-all">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-gray-400 text-sm font-medium mb-2">{title}</p>
            <p className="text-3xl font-bold text-white mb-1">{value}</p>
            {trend && (
              <div className="flex items-center space-x-1">
                {trend === 'up' ? (
                  <ArrowUp className="w-4 h-4 text-green-400" />
                ) : (
                  <ArrowDown className="w-4 h-4 text-red-400" />
                )}
                <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {trendValue}
                </span>
                <span className="text-gray-500 text-sm">vs last month</span>
              </div>
            )}
          </div>
          <div className={`p-4 bg-gradient-to-r ${gradient} rounded-xl shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* ✅ Stats Cards - now dynamic */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Applications"
          value={analytics.experienceStats.totalApplications}
          icon={Users}
          gradient="from-blue-500 to-cyan-500"
          trend="up"
          trendValue="+12%"
        />
        <StatCard
          title="Average Experience"
          value={`${analytics.experienceStats.avgExperience.toFixed(1)} years`}
          icon={TrendingUp}
          gradient="from-green-500 to-emerald-500"
          trend="up"
          trendValue="+0.3"
        />
        <StatCard
          title="Active Interviews"
          value={counts.Interview}
          icon={Target}
          gradient="from-purple-500 to-pink-500"
          trend="up"
          trendValue="+8"
        />
        <StatCard
          title="Success Rate"
          value={`${((counts.Offer / analytics.experienceStats.totalApplications) * 100).toFixed(1)}%`}
          icon={Award}
          gradient="from-orange-500 to-red-500"
          trend={counts.Offer > 10 ? 'up' : 'down'}
          trendValue={counts.Offer > 10 ? '+2%' : '-2%'}
        />
      </div>

      {/* Charts */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
  {/* Status Distribution Pie Chart */}
  <div className="relative group">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-purple-500/20 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
    
    <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl border border-purple-500/20">
          <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-white">Application Status Distribution</h3>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={90}
              fill="#8884d8"
              dataKey="value"
              fontSize={12}
              fontFamily="Inter, system-ui, sans-serif"
            >
              {statusData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={colors[index % colors.length]}
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth={1}
                />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(17, 24, 39, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                backdropFilter: 'blur(16px)',
                color: 'white',
                fontSize: '14px',
                fontFamily: 'Inter, system-ui, sans-serif',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                padding: '12px 16px'
              }}
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legend */}
      <div className="mt-6 grid grid-cols-2 gap-2">
        {statusData.map((entry, index) => (
          <div key={entry.name} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full shadow-sm" 
              style={{ backgroundColor: colors[index % colors.length] }}
            ></div>
            <span className="text-sm text-gray-300 font-medium">{entry.name}</span>
            <span className="text-xs text-gray-400 ml-auto">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  </div>

  {/* Role Distribution Bar Chart */}
  <div className="relative group">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
    
    <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-500/20">
          <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm4-3a1 1 0 00-1 1v1h2V4a1 1 0 00-1-1zm4 3H6v10h8V6z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-white">Applications by Role</h3>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={roleData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.6} />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="rgba(255, 255, 255, 0.1)" 
              horizontal={true}
              vertical={false}
            />
            <XAxis 
              dataKey="name" 
              angle={-45}
              textAnchor="end"
              height={80}
              fontSize={11}
              stroke="#9CA3AF"
              fontFamily="Inter, system-ui, sans-serif"
              tick={{ fill: '#9CA3AF' }}
            />
            <YAxis 
              stroke="#9CA3AF" 
              fontSize={12}
              fontFamily="Inter, system-ui, sans-serif"
              tick={{ fill: '#9CA3AF' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(17, 24, 39, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                backdropFilter: 'blur(16px)',
                color: 'white',
                fontSize: '14px',
                fontFamily: 'Inter, system-ui, sans-serif',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                padding: '12px 16px'
              }}
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
              labelStyle={{ color: '#F3F4F6', fontWeight: '600' }}
            />
            <Bar 
              dataKey="applications" 
              fill="url(#barGradient)"
              radius={[6, 6, 0, 0]}
              filter="url(#glow)"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Summary Stats */}
      <div className="mt-6 flex justify-between items-center p-4 bg-gray-800/30 rounded-2xl border border-gray-700/30">
        <div className="text-center">
          <div className="text-lg font-bold text-white">{roleData.length}</div>
          <div className="text-xs text-gray-400">Total Roles</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-cyan-400">
            {roleData.reduce((acc, curr) => acc + curr.applications, 0)}
          </div>
          <div className="text-xs text-gray-400">Total Apps</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-purple-400">
            {roleData.length > 0 ? Math.round(roleData.reduce((acc, curr) => acc + curr.applications, 0) / roleData.length) : 0}
          </div>
          <div className="text-xs text-gray-400">Avg per Role</div>
        </div>
      </div>
    </div>
  </div>
</div>

      {/* Pipeline Overview */}
      <div className="relative group">
  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
  
  <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-6">
    <div className="flex items-center space-x-3 mb-6">
      <div className="p-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/20">
        <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-white">Pipeline Overview</h3>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Object.entries(counts).filter(([key]) => key !== 'total').map(([status, count]) => {
        const percentage = counts.total > 0 ? ((count / counts.total) * 100).toFixed(1) : 0;
        const colorMap = {
          Applied: { 
            bg: 'from-blue-500/20 to-blue-600/20', 
            border: 'border-blue-500/30',
            text: 'text-blue-400',
            icon: 'text-blue-400',
            glow: 'shadow-blue-500/20'
          },
          Interview: { 
            bg: 'from-yellow-500/20 to-orange-500/20', 
            border: 'border-yellow-500/30',
            text: 'text-yellow-400',
            icon: 'text-yellow-400',
            glow: 'shadow-yellow-500/20'
          },
          Offer: { 
            bg: 'from-green-500/20 to-emerald-500/20', 
            border: 'border-green-500/30',
            text: 'text-green-400',
            icon: 'text-green-400',
            glow: 'shadow-green-500/20'
          },
          Rejected: { 
            bg: 'from-red-500/20 to-pink-500/20', 
            border: 'border-red-500/30',
            text: 'text-red-400',
            icon: 'text-red-400',
            glow: 'shadow-red-500/20'
          }
        };
        
        const config = colorMap[status];
        const icons = {
          Applied: (
            <svg className={`w-6 h-6 ${config.icon}`} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2v1a2 2 0 002 2h4a2 2 0 002-2V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
            </svg>
          ),
          Interview: (
            <svg className={`w-6 h-6 ${config.icon}`} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd"/>
            </svg>
          ),
          Offer: (
            <svg className={`w-6 h-6 ${config.icon}`} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
          ),
          Rejected: (
            <svg className={`w-6 h-6 ${config.icon}`} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
            </svg>
          )
        };
        
        return (
          <div key={status} className="relative group/card">
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${config.bg} rounded-2xl blur opacity-20 group-hover/card:opacity-30 transition-opacity`}></div>
            
            <div className={`relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border ${config.border} text-center group-hover/card:border-opacity-50 transition-all duration-300 ${config.glow} shadow-lg`}>
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className={`p-3 bg-gradient-to-r ${config.bg} rounded-xl border ${config.border}`}>
                  {icons[status]}
                </div>
              </div>
              
              {/* Count */}
              <div className={`text-3xl font-bold ${config.text} mb-2 transition-all duration-300 group-hover/card:scale-110`}>
                {count}
              </div>
              
              {/* Status Label */}
              <div className="text-white font-semibold text-sm mb-2">
                {status}
              </div>
              
              {/* Percentage */}
              <div className="text-xs text-gray-400 mb-3">
                {percentage}% of total
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-700/50 rounded-full h-1.5 mb-2">
                <div 
                  className={`h-1.5 rounded-full bg-gradient-to-r ${config.bg} transition-all duration-500`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>
              
              {/* Additional Info */}
              <div className="text-xs text-gray-500">
                {count === 1 ? '1 application' : `${count} applications`}
              </div>
            </div>
          </div>
        );
      })}
    </div>
    
    {/* Pipeline Summary */}
    <div className="mt-8 p-4 bg-gray-800/30 rounded-2xl border border-gray-700/30">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-white">{counts.total}</div>
          <div className="text-sm text-gray-400">Total Pipeline</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-green-400">
            {counts.total > 0 ? ((counts.Offer / counts.total) * 100).toFixed(1) : 0}%
          </div>
          <div className="text-sm text-gray-400">Success Rate</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-yellow-400">
            {counts.Interview + counts.Offer}
          </div>
          <div className="text-sm text-gray-400">Active Pipeline</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-purple-400">
            {counts.total > 0 ? ((counts.Interview / counts.total) * 100).toFixed(1) : 0}%
          </div>
          <div className="text-sm text-gray-400">Interview Rate</div>
        </div>
      </div>
    </div>
  </div>
</div>
    </div>
  );
};

export default AnalyticsDashboard;
