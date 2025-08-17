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

  const viewResume = () => {
    if (currentResume?.filename) {
      window.open(`/api/upload/resume/${currentResume.filename}`, '_blank');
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

  // Show uploaded resume
  if (currentResume) {
    return (
      <div className="border rounded-lg p-4 bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <File className="w-6 h-6 text-blue-600" />
            <div>
              <p className="font-medium text-gray-900">{currentResume.originalName}</p>
              <p className="text-sm text-gray-500">{formatFileSize(currentResume.size)}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={viewResume}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-md"
              title="View Resume"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={deleteResume}
              className="p-2 text-red-600 hover:bg-red-50 rounded-md"
              title="Remove Resume"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show upload area
  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
      {uploading ? (
        <div className="flex flex-col items-center space-y-2">
          <Loader className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-gray-600">Uploading...</p>
        </div>
      ) : (
        <div className="space-y-3">
          <Upload className="mx-auto h-10 w-10 text-gray-400" />
          <div>
            <p className="font-medium text-gray-900">Upload Resume</p>
            <p className="text-sm text-gray-500">PDF, DOC, DOCX up to 5MB</p>
          </div>
          <label className="cursor-pointer">
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={handleFileSelect}
              disabled={uploading}
            />
            <span className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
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