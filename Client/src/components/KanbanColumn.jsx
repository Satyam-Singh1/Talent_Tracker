// components/KanbanColumn.jsx
import React, { useState } from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import ApplicationCard from './ApplicationCard';
import ApplicationModal from './ApplicationModal';

const KanbanColumn = ({ id, title, color, borderColor, textColor, applications, count }) => {
  const [editingApplication, setEditingApplication] = useState(null);
  const { updateApplicationStatus } = useApplicationStore();

  const handleDrop = async (e) => {
    e.preventDefault();
    const applicationId = e.dataTransfer.getData('applicationId');
    const currentStatus = e.dataTransfer.getData('currentStatus');
    
    if (currentStatus !== id) {
      try {
        await updateApplicationStatus(applicationId, id);
      } catch (error) {
        console.error('Drop failed:', error);
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleEdit = (application) => {
    setEditingApplication(application);
  };

  return (
    <div className="relative group">
      {/* Glassmorphism card with glow effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${color} rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity`}></div>
      
      <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        {/* Column Header */}
        <div className={`p-6 border-b border-white/10 bg-gradient-to-r ${color} backdrop-blur-sm`}>
          <div className="flex justify-between items-center">
            <h3 className={`font-bold text-lg ${textColor}`}>{title}</h3>
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 rounded-full blur"></div>
              <span className="relative bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-white border border-white/20">
                {count}
              </span>
            </div>
          </div>
        </div>

        {/* Column Body */}
        <div
          className="p-4 min-h-[500px] space-y-4"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          {applications.length === 0 ? (
            <div className="text-gray-400 text-center py-12 flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-gray-800/50 rounded-2xl flex items-center justify-center border border-gray-700/50">
                <div className="w-8 h-8 bg-gray-700/50 rounded-lg"></div>
              </div>
              <p className="text-sm">No applications yet</p>
            </div>
          ) : (
            applications.map((application) => (
              <ApplicationCard
                key={application._id}
                application={application}
                onEdit={() => handleEdit(application)}
              />
            ))
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingApplication && (
        <ApplicationModal
          application={editingApplication}
          onClose={() => setEditingApplication(null)}
        />
      )}
    </div>
  );
};

export default KanbanColumn;