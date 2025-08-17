// components/KanbanBoard.jsx
import React from 'react';
import { useApplicationStore } from '../Store/applicationStore';
import KanbanColumn from './KanbanColumn';
import { Loader } from 'lucide-react';

const KanbanBoard = () => {
  const { kanbanData, counts, isLoading } = useApplicationStore();

  const columns = [
    { 
      id: 'Applied', 
      title: 'Applied', 
      color: 'from-blue-500/20 to-blue-600/20',
      borderColor: 'border-blue-500/30',
      textColor: 'text-blue-400'
    },
    { 
      id: 'Interview', 
      title: 'Interview', 
      color: 'from-yellow-500/20 to-orange-500/20',
      borderColor: 'border-yellow-500/30',
      textColor: 'text-yellow-400'
    },
    { 
      id: 'Offer', 
      title: 'Offer', 
      color: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/30',
      textColor: 'text-green-400'
    },
    { 
      id: 'Rejected', 
      title: 'Rejected', 
      color: 'from-red-500/20 to-pink-500/20',
      borderColor: 'border-red-500/30',
      textColor: 'text-red-400'
    }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center space-y-4">
          <Loader className="size-8 animate-spin text-purple-400" />
          <p className="text-gray-300">Loading applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {columns.map((column) => (
        <KanbanColumn
          key={column.id}
          id={column.id}
          title={column.title}
          color={column.color}
          borderColor={column.borderColor}
          textColor={column.textColor}
          applications={kanbanData[column.id] || []}
          count={counts[column.id] || 0}
        />
      ))}
    </div>
  );
};

export default KanbanBoard;