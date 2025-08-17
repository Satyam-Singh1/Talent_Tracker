import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  candidateName: {
    type: String,
    required: [true, "Candidate name is required"],
    trim: true,
    minlength: [2, "Candidate name must be at least 2 characters"]
  },
  role: {
    type: String,
    required: [true, "Role is required"],
    trim: true,
    minlength: [2, "Role must be at least 2 characters"]
  },
  yearsOfExperience: {
    type: Number,
    required: [true, "Years of experience is required"],
    min: [0, "Years of experience cannot be negative"],
    max: [50, "Years of experience cannot exceed 50"]
  },
  resumeLink: {
    type: String,
    required: [true, "Resume link is required"],
    trim: true,
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: "Resume link must be a valid URL"
    }
  },
  resumeFile: {
    filename: String,
    originalName: String,
    size: Number,
    uploadDate: { type: Date, default: Date.now }
  },
  status: {
    type: String,
    enum: {
      values: ['Applied', 'Interview', 'Offer', 'Rejected'],
      message: 'Status must be one of: Applied, Interview, Offer, Rejected'
    },
    default: 'Applied'
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    validate: {
      validator: function(v) {
        return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: "Please enter a valid email"
    }
  },
  // Reference to the user who created this application
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for better query performance
applicationSchema.index({ createdBy: 1, status: 1 });
applicationSchema.index({ role: 1 });
applicationSchema.index({ candidateName: 'text', role: 'text', email: 'text' });

const Application = mongoose.model('Application', applicationSchema);
export default Application;