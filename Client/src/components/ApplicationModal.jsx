import React, { useState } from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import { X, Loader, User, Briefcase, Clock, Link, Mail, FileText, ChevronDown } from 'lucide-react';
import SimpleResumeUpload from './SimpleResumeUpload';

const ApplicationModal = ({ application = null, onClose }) => {
  const { createApplication, updateApplication, isCreating } = useApplicationStore();
  const isEditing = !!application;

  const [formData, setFormData] = useState({
    candidateName: application?.candidateName || '',
    role: application?.role || '',
    yearsOfExperience: application?.yearsOfExperience || 0,
    resumeLink: application?.resumeLink || '',
    resumeFile: application?.resumeFile || null, 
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
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      {/* Background overlay - Fixed positioning and z-index */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal - Properly positioned above backdrop */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden bg-gray-800 shadow-2xl rounded-2xl border border-gray-700 z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
          <h2 className="text-xl font-semibold text-white flex items-center">
            <User className="w-5 h-5 mr-2 text-purple-400" />
            {isEditing ? 'Edit Application' : 'Add New Application'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form - Made scrollable */}
        <div className="px-6 py-6 max-h-[calc(90vh-120px)] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Candidate Name */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <User className="w-4 h-4 inline mr-1" />
                Candidate Name *
              </label>
              <input
                type="text"
                name="candidateName"
                value={formData.candidateName}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-gray-700 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all ${
                  errors.candidateName ? 'border-red-500' : 'border-gray-600'
                }`}
                placeholder="Enter candidate name"
              />
              {errors.candidateName && (
                <p className="text-red-400 text-sm mt-1">{errors.candidateName}</p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <Briefcase className="w-4 h-4 inline mr-1" />
                Role *
              </label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-gray-700 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all ${
                  errors.role ? 'border-red-500' : 'border-gray-600'
                }`}
                placeholder="e.g. Software Engineer"
              />
              {errors.role && (
                <p className="text-red-400 text-sm mt-1">{errors.role}</p>
              )}
            </div>

            {/* Years of Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <Clock className="w-4 h-4 inline mr-1" />
                Years of Experience *
              </label>
              <input
                type="number"
                name="yearsOfExperience"
                value={formData.yearsOfExperience}
                onChange={handleChange}
                min="0"
                max="50"
                className={`w-full px-4 py-3 bg-gray-700 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all ${
                  errors.yearsOfExperience ? 'border-red-500' : 'border-gray-600'
                }`}
              />
              {errors.yearsOfExperience && (
                <p className="text-red-400 text-sm mt-1">{errors.yearsOfExperience}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <Mail className="w-4 h-4 inline mr-1" />
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                placeholder="candidate@email.com"
              />
            </div>

            {/* Status (only for editing) */}
            {isEditing && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <ChevronDown className="w-4 h-4 inline mr-1" />
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                >
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            )}

            {/* Resume Link */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <Link className="w-4 h-4 inline mr-1" />
                Resume Link *
              </label>
              <input
                type="url"
                name="resumeLink"
                value={formData.resumeLink}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-gray-700 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all ${
                  errors.resumeLink ? 'border-red-500' : 'border-gray-600'
                }`}
                placeholder="https://drive.google.com/file/..."
              />
              {errors.resumeLink && (
                <p className="text-red-400 text-sm mt-1">{errors.resumeLink}</p>
              )}
            </div>

            {/* Resume File Upload */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <FileText className="w-4 h-4 inline mr-1" />
                Resume File
              </label>
              <SimpleResumeUpload
                currentResume={formData.resumeFile}
                onResumeChange={(resumeData) => {
                  console.log('Resume data received:', resumeData); // Debug log
                  console.log('Resume type:', typeof resumeData); // Debug log
                  console.log('Is File object:', resumeData instanceof File); // Debug log
                  setFormData(prev => ({
                    ...prev,
                    resumeFile: resumeData
                  }));
                }}
              />
              <p className="text-xs text-gray-400 mt-2">
                Upload a resume file (PDF, DOC, DOCX) or provide a link above
              </p>
              {/* Debug info */}
              {formData.resumeFile && (
                <div className="mt-2 p-2 bg-gray-700/50 rounded text-xs text-gray-400">
                  <p>Debug: Resume file loaded</p>
                  <p>Type: {typeof formData.resumeFile}</p>
                  <p>Name: {formData.resumeFile?.originalName || formData.resumeFile?.name || 'N/A'}</p>
                  <p>Size: {formData.resumeFile?.size || 'N/A'} bytes</p>
                </div>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end space-x-4 mt-8 pt-6 border-t border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-gray-400 hover:text-white transition-colors rounded-xl border border-gray-600 hover:border-gray-500"
              disabled={isCreating}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isCreating}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isCreating ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  <span>{isEditing ? 'Updating...' : 'Creating...'}</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4" />
                  <span>{isEditing ? 'Update Application' : 'Create Application'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationModal;