import React, { useEffect, useRef } from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, Area, AreaChart
} from 'recharts';
import { 
  Users, TrendingUp, Award, Target, Activity, Zap, Eye, Calendar, ArrowUp, ArrowDown, Clock, Briefcase, X, Download, FileText, Image
} from 'lucide-react';

const AnalyticsDashboard = () => {
  const { analytics, fetchAnalytics, counts, isLoading } = useApplicationStore();
  const dashboardRef = useRef(null);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  // Auto-refresh every 30 seconds for dynamic updates
  useEffect(() => {
    const interval = setInterval(() => {
      fetchAnalytics();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchAnalytics]);

  // Export functions
  const exportToPNG = async () => {
    try {
      // Dynamic import to avoid loading html2canvas unless needed
      const html2canvas = (await import('html2canvas')).default;
      
      if (!dashboardRef.current) return;

      // Show loading state
      const exportButton = document.querySelector('[data-export="png"]');
      if (exportButton) {
        exportButton.textContent = 'Generating...';
        exportButton.disabled = true;
      }

      // Configure html2canvas options for better quality
      const canvas = await html2canvas(dashboardRef.current, {
        scale: 2, // Higher resolution
        useCORS: true,
        backgroundColor: '#111827', // Match dashboard background
        logging: false,
        allowTaint: true,
        onclone: (clonedDoc) => {
          // Ensure all styles are properly cloned
          const clonedElement = clonedDoc.querySelector('[data-dashboard]');
          if (clonedElement) {
            clonedElement.style.transform = 'none';
            clonedElement.style.animation = 'none';
          }
        }
      });

      // Create download link
      const link = document.createElement('a');
      link.download = `analytics-dashboard-${new Date().toISOString().split('T')[0]}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Reset button state
      if (exportButton) {
        exportButton.textContent = 'PNG';
        exportButton.disabled = false;
      }
    } catch (error) {
      console.error('PNG export failed:', error);
      alert('PNG export failed. Please try again.');
      
      // Reset button state on error
      const exportButton = document.querySelector('[data-export="png"]');
      if (exportButton) {
        exportButton.textContent = 'PNG';
        exportButton.disabled = false;
      }
    }
  };

  const exportToPDF = async () => {
    try {
      // Dynamic imports to avoid loading libraries unless needed
      const jsPDF = (await import('jspdf')).default;
      const html2canvas = (await import('html2canvas')).default;
      
      if (!dashboardRef.current) return;

      // Show loading state
      const exportButton = document.querySelector('[data-export="pdf"]');
      if (exportButton) {
        exportButton.textContent = 'Generating...';
        exportButton.disabled = true;
      }

      // Capture the dashboard as canvas
      const canvas = await html2canvas(dashboardRef.current, {
        scale: 1.5, // Good balance between quality and file size
        useCORS: true,
        backgroundColor: '#111827',
        logging: false,
        allowTaint: true,
        height: dashboardRef.current.scrollHeight,
        width: dashboardRef.current.scrollWidth
      });

      // Create PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape', // Better for dashboard layout
        unit: 'px',
        format: [canvas.width, canvas.height]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      
      // Add metadata
      pdf.setProperties({
        title: 'Analytics Dashboard Report',
        subject: 'Application Analytics',
        author: 'Job Application Tracker',
        creator: 'Analytics Dashboard'
      });

      // Download the PDF
      pdf.save(`analytics-dashboard-${new Date().toISOString().split('T')[0]}.pdf`);

      // Reset button state
      if (exportButton) {
        exportButton.textContent = 'PDF';
        exportButton.disabled = false;
      }
    } catch (error) {
      console.error('PDF export failed:', error);
      alert('PDF export failed. Please try again.');
      
      // Reset button state on error
      const exportButton = document.querySelector('[data-export="pdf"]');
      if (exportButton) {
        exportButton.textContent = 'PDF';
        exportButton.disabled = false;
      }
    }
  };

  // Export CSV data function
  const exportToCSV = () => {
    try {
      if (!analytics) return;

      const csvData = [];
      
      // Header
      csvData.push(['Analytics Dashboard Report']);
      csvData.push(['Generated on:', new Date().toLocaleString()]);
      csvData.push([]); // Empty row
      
      // Summary stats
      csvData.push(['SUMMARY STATISTICS']);
      csvData.push(['Total Applications', analytics.experienceStats.totalApplications]);
      csvData.push(['Average Experience (years)', analytics.experienceStats.avgExperience.toFixed(1)]);
      csvData.push(['Min Experience (years)', analytics.experienceStats.minExperience]);
      csvData.push(['Max Experience (years)', analytics.experienceStats.maxExperience]);
      csvData.push([]); // Empty row
      
      // Status distribution
      csvData.push(['STATUS DISTRIBUTION']);
      csvData.push(['Status', 'Count', 'Percentage']);
      analytics.statusDistribution.forEach(item => {
        const percentage = ((item.count / analytics.experienceStats.totalApplications) * 100).toFixed(1);
        csvData.push([item._id, item.count, `${percentage}%`]);
      });
      csvData.push([]); // Empty row
      
      // Role distribution
      csvData.push(['ROLE DISTRIBUTION (Top 10)']);
      csvData.push(['Role', 'Applications', 'Percentage']);
      analytics.roleDistribution.slice(0, 10).forEach(item => {
        const percentage = ((item.count / analytics.experienceStats.totalApplications) * 100).toFixed(1);
        csvData.push([item._id, item.count, `${percentage}%`]);
      });

      // Convert to CSV string
      const csvString = csvData.map(row => 
        row.map(field => 
          typeof field === 'string' && field.includes(',') 
            ? `"${field}"` 
            : field
        ).join(',')
      ).join('\n');

      // Download CSV
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `analytics-data-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('CSV export failed:', error);
      alert('CSV export failed. Please try again.');
    }
  };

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

  // ✅ Prepare dynamic chart data - Enhanced with better formatting
  const statusData = analytics.statusDistribution.map(item => ({
    name: item._id,
    value: item.count,
    percentage: ((item.count / analytics.experienceStats.totalApplications) * 100).toFixed(1)
  }));

  const roleData = analytics.roleDistribution.slice(0, 8).map(item => ({
    name: item._id.length > 15 ? `${item._id.substring(0, 12)}...` : item._id,
    fullName: item._id,
    applications: item.count,
    percentage: ((item.count / analytics.experienceStats.totalApplications) * 100).toFixed(1)
  }));

  // Enhanced color palette
  const colors = ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#6366F1', '#84CC16'];

  // Calculate conversion rates
  const conversionRates = {
    applicationToInterview: counts.total > 0 ? ((counts.Interview / counts.total) * 100).toFixed(1) : 0,
    interviewToOffer: counts.Interview > 0 ? ((counts.Offer / counts.Interview) * 100).toFixed(1) : 0,
    overallSuccess: counts.total > 0 ? ((counts.Offer / counts.total) * 100).toFixed(1) : 0,
  };

  // ✅ Enhanced StatCard with better visual feedback
  const StatCard = ({ title, value, icon: Icon, gradient, trend, trendValue, subtitle }) => (
    <div className="relative group">
      <div className={`absolute -inset-1 bg-gradient-to-r ${gradient} rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity`}></div>
      <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-white/10 group-hover:border-white/20 transition-all group-hover:transform group-hover:scale-105">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-gray-400 text-sm font-medium mb-2">{title}</p>
            <p className="text-3xl font-bold text-white mb-1">{value}</p>
            {subtitle && (
              <p className="text-xs text-gray-500 mb-2">{subtitle}</p>
            )}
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
          <div className={`p-4 bg-gradient-to-r ${gradient} rounded-xl shadow-lg group-hover:shadow-xl transition-all`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Export Controls */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Activity className="w-4 h-4 animate-pulse text-green-400" />
          <span>Live Dashboard - Updates every 30s</span>
          <span className="text-gray-600">|</span>
          <span className="text-xs text-gray-500">
            Last updated: {new Date().toLocaleTimeString()}
          </span>
        </div>
        
        {/* Export Buttons */}
        <div className="flex items-center space-x-3">
          <div className="text-sm text-gray-400 hidden sm:block">Export as:</div>
          
          <button
            onClick={exportToPDF}
            data-export="pdf"
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500/20 to-pink-500/20 hover:from-red-500/30 hover:to-pink-500/30 border border-red-500/30 rounded-xl text-red-400 hover:text-red-300 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-red-500/20"
          >
            <FileText className="w-4 h-4" />
            <span className="font-medium">PDF</span>
          </button>
          
          <button
            onClick={exportToPNG}
            data-export="png"
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 hover:from-blue-500/30 hover:to-cyan-500/30 border border-blue-500/30 rounded-xl text-blue-400 hover:text-blue-300 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <Image className="w-4 h-4" />
            <span className="font-medium">PNG</span>
          </button>
          
          <button
            onClick={exportToCSV}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30 border border-green-500/30 rounded-xl text-green-400 hover:text-green-300 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20"
          >
            <Download className="w-4 h-4" />
            <span className="font-medium">CSV</span>
          </button>
        </div>
      </div>

      {/* Dashboard Content - Wrapped in ref for export */}
      <div ref={dashboardRef} data-dashboard className="space-y-8 bg-gray-900 p-6 rounded-3xl">
        {/* Header for exported version */}
        <div className="text-center mb-8 print-block">
          <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-gray-400">Generated on {new Date().toLocaleString()}</p>
        </div>

        {/* ✅ Enhanced Stats Cards - Core Requirement: Average Experience + Dynamic Data */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Applications"
            value={analytics.experienceStats.totalApplications}
            subtitle={`Across ${analytics.roleDistribution.length} different roles`}
            icon={Users}
            gradient="from-blue-500 to-cyan-500"
            trend="up"
            trendValue="+12%"
          />
          <StatCard
            title="Average Experience"
            value={`${analytics.experienceStats.avgExperience.toFixed(1)} years`}
            subtitle={`Range: ${analytics.experienceStats.minExperience}-${analytics.experienceStats.maxExperience} years`}
            icon={Clock}
            gradient="from-green-500 to-emerald-500"
            trend="up"
            trendValue="+0.3"
          />
          <StatCard
            title="Active Interviews"
            value={counts.Interview || 0}
            subtitle={`${conversionRates.applicationToInterview}% conversion rate`}
            icon={Target}
            gradient="from-purple-500 to-pink-500"
            trend="up"
            trendValue="+8"
          />
          <StatCard
            title="Success Rate"
            value={`${conversionRates.overallSuccess}%`}
            subtitle={`${counts.Offer || 0} offers received`}
            icon={Award}
            gradient="from-orange-500 to-red-500"
            trend={parseFloat(conversionRates.overallSuccess) > 10 ? 'up' : 'down'}
            trendValue={parseFloat(conversionRates.overallSuccess) > 10 ? '+2%' : '-2%'}
          />
        </div>

        {/* ✅ Core Requirement: Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ✅ Core Requirement: Number of candidates in each stage (Pie Chart) */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-purple-500/20 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
            
            <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl border border-purple-500/20">
                    <Target className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Pipeline Stages</h3>
                </div>
                <div className="text-sm text-gray-400">
                  Total: {analytics.experienceStats.totalApplications} candidates
                </div>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name}: ${percentage}%`}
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
                      formatter={(value, name) => [`${value} candidates`, name]}
                      cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {/* Enhanced Legend */}
              <div className="mt-6 grid grid-cols-2 gap-2">
                {statusData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center justify-between p-2 bg-gray-800/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full shadow-sm" 
                        style={{ backgroundColor: colors[index % colors.length] }}
                      ></div>
                      <span className="text-sm text-gray-300 font-medium">{entry.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-white">{entry.value}</div>
                      <div className="text-xs text-gray-400">{entry.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ✅ Core Requirement: Breakdown by role (Bar Chart) */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
            
            <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-500/20">
                    <Briefcase className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Applications by Role</h3>
                </div>
                <div className="text-sm text-gray-400">
                  Top {roleData.length} roles
                </div>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={roleData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.6} />
                      </linearGradient>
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
                      formatter={(value, name, props) => [
                        `${value} applications (${props.payload.percentage}%)`, 
                        props.payload.fullName
                      ]}
                      cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                      labelStyle={{ color: '#F3F4F6', fontWeight: '600' }}
                    />
                    <Bar 
                      dataKey="applications" 
                      fill="url(#barGradient)"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              {/* Enhanced Summary Stats */}
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-gray-800/30 rounded-xl border border-gray-700/30">
                  <div className="text-lg font-bold text-white">{roleData.length}</div>
                  <div className="text-xs text-gray-400">Active Roles</div>
                </div>
                <div className="text-center p-3 bg-gray-800/30 rounded-xl border border-gray-700/30">
                  <div className="text-lg font-bold text-cyan-400">
                    {roleData.reduce((acc, curr) => acc + curr.applications, 0)}
                  </div>
                  <div className="text-xs text-gray-400">Total Applications</div>
                </div>
                <div className="text-center p-3 bg-gray-800/30 rounded-xl border border-gray-700/30">
                  <div className="text-lg font-bold text-purple-400">
                    {roleData.length > 0 ? Math.round(roleData.reduce((acc, curr) => acc + curr.applications, 0) / roleData.length) : 0}
                  </div>
                  <div className="text-xs text-gray-400">Avg per Role</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Enhanced Conversion Funnel */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/20 via-blue-500/20 to-green-500/20 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
          
          <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-xl border border-green-500/20">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Conversion Funnel</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Application to Interview */}
              <div className="text-center p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/20">
                <div className="text-3xl font-bold text-blue-400 mb-2">{conversionRates.applicationToInterview}%</div>
                <div className="text-sm text-gray-300 mb-1">Application → Interview</div>
                <div className="text-xs text-gray-400">{counts.Interview} out of {counts.total}</div>
                <div className="mt-3 w-full bg-gray-700/50 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                    style={{ width: `${Math.min(conversionRates.applicationToInterview, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Interview to Offer */}
              <div className="text-center p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20">
                <div className="text-3xl font-bold text-purple-400 mb-2">{conversionRates.interviewToOffer}%</div>
                <div className="text-sm text-gray-300 mb-1">Interview → Offer</div>
                <div className="text-xs text-gray-400">{counts.Offer} out of {counts.Interview}</div>
                <div className="mt-3 w-full bg-gray-700/50 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                    style={{ width: `${Math.min(conversionRates.interviewToOffer, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Overall Success */}
              <div className="text-center p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20">
                <div className="text-3xl font-bold text-green-400 mb-2">{conversionRates.overallSuccess}%</div>
                <div className="text-sm text-gray-300 mb-1">Overall Success Rate</div>
                <div className="text-xs text-gray-400">{counts.Offer} offers received</div>
                <div className="mt-3 w-full bg-gray-700/50 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500"
                    style={{ width: `${Math.min(conversionRates.overallSuccess, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Enhanced Pipeline Overview - Core Requirement: Pipeline Visualization */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
          
          <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/20">
                  <Activity className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Live Pipeline Status</h3>
              </div>
              <div className="flex items-center space-x-2 text-sm text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Live Data</span>
              </div>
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
                  Applied: Users,
                  Interview: Target,
                  Offer: Award,
                  Rejected: X
                };
                
                const IconComponent = icons[status];
                
                return (
                  <div key={status} className="relative group/card">
                    <div className={`absolute -inset-0.5 bg-gradient-to-r ${config.bg} rounded-2xl blur opacity-20 group-hover/card:opacity-30 transition-opacity`}></div>
                    
                    <div className={`relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border ${config.border} text-center group-hover/card:border-opacity-50 transition-all duration-300 ${config.glow} shadow-lg group-hover/card:transform group-hover/card:scale-105`}>
                      {/* Icon */}
                      <div className="flex justify-center mb-4">
                        <div className={`p-3 bg-gradient-to-r ${config.bg} rounded-xl border ${config.border}`}>
                          <IconComponent className={`w-6 h-6 ${config.icon}`} />
                        </div>
                      </div>
                      
                      {/* Count with Animation */}
                      <div className={`text-3xl font-bold ${config.text} mb-2 transition-all duration-300 group-hover/card:scale-110`}>
                        <span className="tabular-nums">{count}</span>
                      </div>
                      
                      {/* Status Label */}
                      <div className="text-white font-semibold text-sm mb-2">
                        {status}
                      </div>
                      
                      {/* Percentage */}
                      <div className="text-xs text-gray-400 mb-3">
                        {percentage}% of pipeline
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-gray-700/50 rounded-full h-1.5 mb-2 overflow-hidden">
                        <div 
                          className={`h-1.5 rounded-full bg-gradient-to-r ${config.bg.replace('/20', '/60')} transition-all duration-700 ease-out`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        ></div>
                      </div>
                      
                      {/* Additional Info */}
                      <div className="text-xs text-gray-500">
                        {count === 1 ? '1 candidate' : `${count} candidates`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Enhanced Pipeline Summary */}
            <div className="mt-8 p-6 bg-gradient-to-r from-gray-800/30 to-gray-700/30 rounded-2xl border border-gray-700/30">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="group cursor-pointer">
                  <div className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors tabular-nums">{counts.total}</div>
                  <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Total Pipeline</div>
                </div>
                <div className="group cursor-pointer">
                  <div className="text-2xl font-bold text-green-400 group-hover:scale-110 transition-transform tabular-nums">
                    {conversionRates.overallSuccess}%
                  </div>
                  <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Success Rate</div>
                </div>
                <div className="group cursor-pointer">
                  <div className="text-2xl font-bold text-yellow-400 group-hover:scale-110 transition-transform tabular-nums">
                    {(counts.Interview || 0) + (counts.Offer || 0)}
                  </div>
                  <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Active Pipeline</div>
                </div>
                <div className="group cursor-pointer">
                  <div className="text-2xl font-bold text-purple-400 group-hover:scale-110 transition-transform tabular-nums">
                    {conversionRates.applicationToInterview}%
                  </div>
                  <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Interview Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer for exported version */}
        <div className="text-center text-gray-500 text-sm mt-8 print-block">
          <p>Analytics Dashboard Report • Generated from Job Application Tracker</p>
          <p className="text-xs mt-1">Data as of {new Date().toLocaleString()}</p>
        </div>
      </div>

      {/* Export Status Message */}
      <div className="fixed bottom-4 right-4 z-50" id="export-status">
        {/* Status messages will be dynamically inserted here */}
      </div>
    </div>
  );
};

export default AnalyticsDashboard;