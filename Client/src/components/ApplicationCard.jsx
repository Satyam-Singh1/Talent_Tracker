// components/ApplicationCard.jsx
import React from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import { Edit, Trash2, ExternalLink, Mail, User, Briefcase, Clock, Calendar } from 'lucide-react';

const ApplicationCard = ({ application, onEdit }) => {
  const { deleteApplication } = useApplicationStore();

  const handleDragStart = (e) => {
    e.dataTransfer.setData('applicationId', application._id);
    e.dataTransfer.setData('currentStatus', application.status);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await deleteApplication(application._id);
      } catch (error) {
        console.error('Delete failed:', error);
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="relative group cursor-move" draggable onDragStart={handleDragStart}>
      {/* Card glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-5 hover:border-purple-500/30 transition-all duration-300 shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <div className="p-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl border border-purple-500/20">
              <User className="w-4 h-4 text-purple-400" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-white truncate text-sm">
                {application.candidateName}
              </h4>
              <p className="text-gray-400 text-xs truncate">
                {application.email}
              </p>
            </div>
          </div>
          <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={onEdit}
              className="p-1.5 text-gray-400 hover:text-purple-400 transition-colors hover:bg-purple-500/10 rounded-lg"
              title="Edit"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              className="p-1.5 text-gray-400 hover:text-red-400 transition-colors hover:bg-red-500/10 rounded-lg"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Role */}
        <div className="flex items-center space-x-2 mb-3">
          <Briefcase className="w-4 h-4 text-cyan-400" />
          <p className="text-sm font-medium text-gray-200 truncate">
            {application.role}
          </p>
        </div>

        {/* Experience */}
        <div className="flex items-center space-x-2 mb-4">
          <Clock className="w-4 h-4 text-green-400" />
          <p className="text-sm text-gray-300">
            {application.yearsOfExperience} years experience
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex space-x-2">
            {application.resumeLink && (
              <a
                href={application.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors rounded-lg border border-blue-500/20"
                title="View Resume"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {application.email && (
              <a
                href={`mailto:${application.email}`}
                className="p-2 bg-gray-700/50 text-gray-300 hover:bg-gray-600/50 transition-colors rounded-lg border border-gray-600/50"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Date */}
        <div className="flex items-center space-x-2 pt-3 border-t border-gray-700/50">
          <Calendar className="w-3 h-3 text-gray-500" />
          <p className="text-xs text-gray-500">
            Applied: {formatDate(application.createdAt)}
          </p>
        </div>

        {/* Status indicator */}
        <div className="absolute top-3 right-3">
          <div className={`w-2 h-2 rounded-full ${
            application.status === 'Applied' ? 'bg-blue-400' :
            application.status === 'Interview' ? 'bg-yellow-400' :
            application.status === 'Offer' ? 'bg-green-400' :
            'bg-red-400'
          } shadow-lg`}></div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;