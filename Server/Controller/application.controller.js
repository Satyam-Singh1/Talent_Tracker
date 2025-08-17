import Application from "../Models/application.js";
import { validationResult, body } from "express-validator";

// GET /api/applications - Get all applications for the logged-in user
export const getAllApplications = async (req, res) => {
  try {
    const { status, role, search } = req.query;
    const userId = req.user._id;

    let filter = { createdBy: userId };

    // Apply filters
    if (status && status !== 'all') {
      filter.status = status;
    }
    if (role && role !== 'all') {
      filter.role = new RegExp(role, 'i');
    }
    if (search) {
      filter.$or = [
        { candidateName: new RegExp(search, 'i') },
        { role: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') }
      ];
    }

    const applications = await Application.find(filter).sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ message: error.message });
  }
};

// GET /api/applications/kanban - Get applications organized by status (Kanban view)
export const getKanbanData = async (req, res) => {
  try {
    const userId = req.user._id;
    const { role, search } = req.query;

    let filter = { createdBy: userId };
    
    // Apply filters
    if (role && role !== 'all') {
      filter.role = new RegExp(role, 'i');
    }
    if (search) {
      filter.$or = [
        { candidateName: new RegExp(search, 'i') },
        { role: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') }
      ];
    }

    const applications = await Application.find(filter).sort({ createdAt: -1 });

    // Organize by status for Kanban board
    const kanbanData = {
      Applied: applications.filter(app => app.status === 'Applied'),
      Interview: applications.filter(app => app.status === 'Interview'),
      Offer: applications.filter(app => app.status === 'Offer'),
      Rejected: applications.filter(app => app.status === 'Rejected')
    };

    // Add counts for each column
    const counts = {
      Applied: kanbanData.Applied.length,
      Interview: kanbanData.Interview.length,
      Offer: kanbanData.Offer.length,
      Rejected: kanbanData.Rejected.length,
      total: applications.length
    };

    res.json({ kanbanData, counts });
  } catch (error) {
    console.error('Error fetching kanban data:', error);
    res.status(500).json({ message: error.message });
  }
};

// POST /api/applications - Create new application
export const createApplication = async (req, res) => {
  const { candidateName, role, yearsOfExperience, resumeLink, email } = req.body;

  try {
    // 1. Validate required fields
    if (!candidateName || !role || yearsOfExperience === undefined || !resumeLink) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    // 2. Validate years of experience
    if (yearsOfExperience < 0 || yearsOfExperience > 50) {
      return res.status(400).json({ message: "Years of experience must be between 0 and 50" });
    }

    // 3. Validate resume link
    if (!/^https?:\/\/.+/.test(resumeLink)) {
      return res.status(400).json({ message: "Resume link must be a valid URL" });
    }

    // 4. Validate email if provided
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email" });
    }

    // 5. Create new application
    const newApplication = new Application({
      candidateName,
      role,
      yearsOfExperience,
      resumeLink,
      email: email || '',
      createdBy: req.user._id,
    });

    await newApplication.save();

    res.status(201).json(newApplication);
  } catch (error) {
    console.error("Error creating application:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// GET /api/applications/:id - Get single application
export const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findOne({ 
      _id: req.params.id, 
      createdBy: req.user._id 
    });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.json(application);
  } catch (error) {
    console.error('Error fetching application:', error);
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/applications/:id - Update application
export const updateApplication = async (req, res) => {
  const { candidateName, role, yearsOfExperience, resumeLink, email, status } = req.body;

  try {
    // Find the application
    const application = await Application.findOne({ 
      _id: req.params.id, 
      createdBy: req.user._id 
    });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Validate fields if provided
    if (yearsOfExperience !== undefined && (yearsOfExperience < 0 || yearsOfExperience > 50)) {
      return res.status(400).json({ message: "Years of experience must be between 0 and 50" });
    }

    if (resumeLink && !/^https?:\/\/.+/.test(resumeLink)) {
      return res.status(400).json({ message: "Resume link must be a valid URL" });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email" });
    }

    if (status && !['Applied', 'Interview', 'Offer', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    // Update application
    const updatedApplication = await Application.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      { 
        candidateName: candidateName || application.candidateName,
        role: role || application.role,
        yearsOfExperience: yearsOfExperience !== undefined ? yearsOfExperience : application.yearsOfExperience,
        resumeLink: resumeLink || application.resumeLink,
        email: email !== undefined ? email : application.email,
        status: status || application.status
      },
      { new: true, runValidators: true }
    );

    res.json(updatedApplication);
  } catch (error) {
    console.error('Error updating application:', error);
    res.status(500).json({ message: error.message });
  }
};

// PATCH /api/applications/:id/status - Update application status (for Kanban drag & drop)
export const updateApplicationStatus = async (req, res) => {
  const { status } = req.body;

  try {
    // Validate status
    if (!status || !['Applied', 'Interview', 'Offer', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.json(application);
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/applications/:id - Delete application
export const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({ 
      _id: req.params.id, 
      createdBy: req.user._id 
    });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    console.error('Error deleting application:', error);
    res.status(500).json({ message: error.message });
  }
};