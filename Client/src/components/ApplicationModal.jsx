// components/ApplicationModal.jsx
import React, { useState } from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import { X, User, Briefcase, Clock, ExternalLink, Mail, CheckCircle } from 'lucide-react';

const ApplicationModal = ({ application = null, onClose }) => {
  const { createApplication, updateApplication, isCreating } = useApplicationStore();
  const isEditing = !!application;

  const [formData, setFormData] = useState({
    candidateName: application?.candidateName || '',
    role: application?.role || '',
    yearsOfExperience: application?.yearsOfExperience || 0,
    resumeLink: application?.resumeLink || '',
    email: application?.email || '',
    status: application?.status || 'Applied'
  });

  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors = {};
    if (!formData.candidateName.trim()) newErrors.candidateName = 'Candidate name is required';
    if (!formData.role.trim()) newErrors.role = 'Role is required';
    if (formData.yearsOfExperience < 0) newErrors.yearsOfExperience = 'Experience cannot be negative';
    if (!formData.resumeLink.trim()) newErrors.resumeLink = 'Resume link is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      if (isEditing) {
        await updateApplication(application._id, formData);
      } else {
        await createApplication(formData);
      }
      onClose();
    } catch (error) {
      console.error('Submit failed:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'yearsOfExperience' ? parseInt(value) || 0 : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md relative group">
        {/* Modal glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/50 via-cyan-500/50 to-purple-500/50 rounded-3xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
        
        <div className="relative bg-gray-900/90 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-white/10 bg-gradient-to-r from-purple-500/10 to-cyan-500/10">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl border border-purple-500/20">
                {isEditing ? <User className="w-5 h-5 text-purple-400" /> : <User className="w-5 h-5 text-cyan-400" />}
              </div>
              <h2 className="text-xl font-semibold text-white">
                {isEditing ? 'Edit Application' : 'Add New Application'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <div className="p-6 space-y-5">
            {/* Candidate Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Candidate Name *
              </label>
              <div className="relative group">
                <User className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-purple-400 transition-colors" />
                <input
                  type="text"
                  name="candidateName"
                  value={formData.candidateName}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-4 bg-gray-800/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all backdrop-blur-sm ${
                    errors.candidateName 
                      ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20' 
                      : 'border-gray-600/50 focus:border-purple-500/50 focus:ring-purple-500/20'
                  }`}
                  placeholder="Enter candidate name"
                />
              </div>
              {errors.candidateName && (
                <p className="text-red-400 text-sm mt-2 flex items-center">
                  <X className="w-4 h-4 mr-1" />
                  {errors.candidateName}
                </p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Role *
              </label>
              <div className="relative group">
                <Briefcase className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-cyan-400 transition-colors" />
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-4 bg-gray-800/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all backdrop-blur-sm ${
                    errors.role 
                      ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20' 
                      : 'border-gray-600/50 focus:border-cyan-500/50 focus:ring-cyan-500/20'
                  }`}
                  placeholder="e.g. Software Engineer"
                />
              </div>
              {errors.role && (
                <p className="text-red-400 text-sm mt-2 flex items-center">
                  <X className="w-4 h-4 mr-1" />
                  {errors.role}
                </p>
              )}
            </div>

            {/* Years of Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Years of Experience *
              </label>
              <div className="relative group">
                <Clock className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-green-400 transition-colors" />
                <input
                  type="number"
                  name="yearsOfExperience"
                  value={formData.yearsOfExperience}
                  onChange={handleChange}
                  min="0"
                  max="50"
                  className={`w-full pl-12 pr-4 py-4 bg-gray-800/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all backdrop-blur-sm ${
                    errors.yearsOfExperience 
                      ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20' 
                      : 'border-gray-600/50 focus:border-green-500/50 focus:ring-green-500/20'
                  }`}
                />
              </div>
              {errors.yearsOfExperience && (
                <p className="text-red-400 text-sm mt-2 flex items-center">
                  <X className="w-4 h-4 mr-1" />
                  {errors.yearsOfExperience}
                </p>
              )}
            </div>

            {/* Resume Link */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Resume Link *
              </label>
              <div className="relative group">
                <ExternalLink className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-blue-400 transition-colors" />
                <input
                  type="url"
                  name="resumeLink"
                  value={formData.resumeLink}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-4 bg-gray-800/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all backdrop-blur-sm ${
                    errors.resumeLink 
                      ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20' 
                      : 'border-gray-600/50 focus:border-blue-500/50 focus:ring-blue-500/20'
                  }`}
                  placeholder="https://..."
                />
              </div>
              {errors.resumeLink && (
                <p className="text-red-400 text-sm mt-2 flex items-center">
                  <X className="w-4 h-4 mr-1" />
                  {errors.resumeLink}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <div className="relative group">
                <Mail className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-orange-400 transition-colors" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-orange-500/50 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all backdrop-blur-sm"
                  placeholder="candidate@email.com"
                />
              </div>
            </div>

            {/* Status (only for editing) */}
            {isEditing && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Status
                </label>
                <div className="relative group">
                  <CheckCircle className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-indigo-400 transition-colors" />
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all backdrop-blur-sm"
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex space-x-4 pt-6">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-4 bg-gray-800/50 border border-gray-600/50 text-gray-300 rounded-xl hover:bg-gray-700/50 hover:text-white transition-all backdrop-blur-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isCreating}
                className="flex-1 relative group overflow-hidden px-6 py-4 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl opacity-90 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl blur group-hover:blur-md transition-all"></div>
                <span className="relative z-10 text-white flex items-center justify-center">
                  {isCreating ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </div>
                  ) : (
                    isEditing ? 'Update Application' : 'Create Application'
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationModal;