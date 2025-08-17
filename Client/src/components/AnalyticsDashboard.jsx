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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution Pie Chart */}
        <div className="bg-red rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Role Distribution Bar Chart */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Applications by Role</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  fontSize={12}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="applications" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Pipeline Overview */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Pipeline Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(counts).filter(([key]) => key !== 'total').map(([status, count]) => {
            const percentage = counts.total > 0 ? ((count / counts.total) * 100).toFixed(1) : 0;
            const colorMap = {
              Applied: 'bg-blue-100 text-blue-800',
              Interview: 'bg-yellow-100 text-yellow-800', 
              Offer: 'bg-green-100 text-green-800',
              Rejected: 'bg-red-100 text-red-800'
            };
            
            return (
              <div key={status} className="text-center">
                <div className={`rounded-lg p-4 ${colorMap[status]}`}>
                  <div className="text-2xl font-bold">{count}</div>
                  <div className="text-sm font-medium">{status}</div>
                  <div className="text-xs">{percentage}% of total</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
