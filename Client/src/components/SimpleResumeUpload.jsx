import React, { useState } from 'react';
import { Upload, File, X, Eye, Loader } from 'lucide-react';
import { axiosInstance } from '../lib/axios';
import toast from 'react-hot-toast';

const SimpleResumeUpload = ({ currentResume, onResumeChange }) => {
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Only PDF, DOC, and DOCX files are allowed');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await axiosInstance.post('/upload/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      toast.success('Resume uploaded successfully!');
      onResumeChange({
        filename: response.data.filename,
        originalName: response.data.originalName,
        size: response.data.size
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(error.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const viewResume = async () => {
    if (currentResume?.filename) {
      try {
        // Get the base URL from your axios instance or define it
        const baseURL = axiosInstance.defaults.baseURL || 'http://localhost:5000'; // Adjust this to match your backend URL
        const resumeUrl = `${baseURL}/upload/resume/${currentResume.filename}`;
        
        // Option 1: Direct window.open
        window.open(resumeUrl, '_blank');
        
        // Option 2: If direct access doesn't work, fetch and create blob URL
        // Uncomment below and comment above if needed
        /*
        const response = await axiosInstance.get(`/upload/resume/${currentResume.filename}`, {
          responseType: 'blob'
        });
        const blob = new Blob([response.data], { type: response.headers['content-type'] });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        // Clean up the URL after some time
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        */
      } catch (error) {
        console.error('Error viewing resume:', error);
        toast.error('Failed to open resume');
      }
    }
  };

  const deleteResume = async () => {
    if (!currentResume?.filename) return;

    try {
      await axiosInstance.delete(`/upload/resume/${currentResume.filename}`);
      toast.success('Resume removed');
      onResumeChange(null);
    } catch (error) {
      toast.error('Failed to remove resume');
    }
  };

  const formatFileSize = (bytes) => {
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  };

  // Show uploaded resume with updated styling to match your theme
  if (currentResume) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-75"></div>
              <div className="relative bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg border border-white/10">
                <File className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <p className="font-medium text-white">{currentResume.originalName}</p>
              <p className="text-sm text-gray-400">{formatFileSize(currentResume.size)}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={viewResume}
              className="p-2 text-blue-400 hover:text-blue-300 hover:bg-gray-700/50 rounded-lg transition-colors border border-gray-600/50"
              title="View Resume"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={deleteResume}
              className="p-2 text-red-400 hover:text-red-300 hover:bg-gray-700/50 rounded-lg transition-colors border border-gray-600/50"
              title="Remove Resume"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show upload area with updated styling
  return (
    <div className="border-2 border-dashed border-gray-600/50 rounded-xl p-6 text-center hover:border-gray-500/50 transition-colors bg-gray-800/20">
      {uploading ? (
        <div className="flex flex-col items-center space-y-2">
          <Loader className="w-8 h-8 animate-spin text-purple-400" />
          <p className="text-gray-300">Uploading...</p>
        </div>
      ) : (
        <div className="space-y-3">
          <Upload className="mx-auto h-10 w-10 text-gray-400" />
          <div>
            <p className="font-medium text-white">Upload Resume</p>
            <p className="text-sm text-gray-400">PDF, DOC, DOCX up to 5MB</p>
          </div>
          <label className="cursor-pointer">
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={handleFileSelect}
              disabled={uploading}
            />
            <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg hover:from-purple-600 hover:to-cyan-600 transition-all shadow-lg shadow-purple-500/25">
              <Upload className="w-4 h-4 mr-2" />
              Choose File
            </span>
          </label>
        </div>
      )}
    </div>
  );
};

export default SimpleResumeUpload;