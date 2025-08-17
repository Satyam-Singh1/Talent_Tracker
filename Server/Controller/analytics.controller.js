import Application from "../Models/application.js";

// GET /api/analytics/dashboard - Complete dashboard analytics
export const getDashboardAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Status Distribution (for pie/bar chart)
    const statusStats = await Application.aggregate([
      { $match: { createdBy: userId } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // 2. Role Distribution (for bar chart)
    const roleStats = await Application.aggregate([
      { $match: { createdBy: userId } },
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // 3. Average Experience
    const experienceStats = await Application.aggregate([
      { $match: { createdBy: userId } },
      {
        $group: {
          _id: null,
          avgExperience: { $avg: '$yearsOfExperience' },
          totalApplications: { $sum: 1 }
        }
      }
    ]);

    const analytics = {
      statusDistribution: statusStats,
      roleDistribution: roleStats,
      experienceStats: experienceStats[0] || {
        avgExperience: 0,
        totalApplications: 0
      }
    };

    res.json(analytics);
  } catch (error) {
    console.error('Error fetching dashboard analytics:', error);
    res.status(500).json({ message: error.message });
  }
};

// GET /api/analytics/pipeline - Hiring pipeline stats
export const getPipelineStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const pipelineStats = await Application.aggregate([
      { $match: { createdBy: userId } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Calculate conversion rates
    const statusCounts = pipelineStats.reduce((acc, stat) => {
      acc[stat._id] = stat.count;
      return acc;
    }, {});

    const totalApplications = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);

    const conversionRates = {
      appliedToInterview: statusCounts.Applied ? 
        ((statusCounts.Interview || 0) / statusCounts.Applied * 100).toFixed(2) : 0,
      interviewToOffer: statusCounts.Interview ? 
        ((statusCounts.Offer || 0) / statusCounts.Interview * 100).toFixed(2) : 0,
      overallSuccess: totalApplications ? 
        ((statusCounts.Offer || 0) / totalApplications * 100).toFixed(2) : 0
    };

    res.json({
      pipelineStats,
      conversionRates,
      totalApplications
    });
  } catch (error) {
    console.error('Error fetching pipeline analytics:', error);
    res.status(500).json({ message: error.message });
  }
};

// GET /api/analytics/roles - Role-based analytics
export const getRoleStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const roleAnalytics = await Application.aggregate([
      { $match: { createdBy: userId } },
      {
        $group: {
          _id: '$role',
          totalApplications: { $sum: 1 },
          avgExperience: { $avg: '$yearsOfExperience' },
          applied: {
            $sum: { $cond: [{ $eq: ['$status', 'Applied'] }, 1, 0] }
          },
          interview: {
            $sum: { $cond: [{ $eq: ['$status', 'Interview'] }, 1, 0] }
          },
          offer: {
            $sum: { $cond: [{ $eq: ['$status', 'Offer'] }, 1, 0] }
          },
          rejected: {
            $sum: { $cond: [{ $eq: ['$status', 'Rejected'] }, 1, 0] }
          }
        }
      },
      {
        $addFields: {
          successRate: {
            $multiply: [
              { $divide: ['$offer', '$totalApplications'] },
              100
            ]
          }
        }
      },
      { $sort: { totalApplications: -1 } }
    ]);

    res.json(roleAnalytics);
  } catch (error) {
    console.error('Error fetching role analytics:', error);
    res.status(500).json({ message: error.message });
  }
};