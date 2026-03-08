import { Calendar, User, AlertCircle, Clock } from 'lucide-react';
import { format, isPast, isToday, isTomorrow } from 'date-fns';

const priorityConfig = {
  low: { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200', dot: 'bg-gray-400' },
  medium: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', dot: 'bg-blue-500' },
  high: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' },
  urgent: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', dot: 'bg-red-500' }
};

const TaskCard = ({ task, isDragging }) => {
  const priority = priorityConfig[task.priority];
  
  const getDueDateStatus = () => {
    if (!task.dueDate) return null;
    const dueDate = new Date(task.dueDate);
    
    if (isPast(dueDate) && task.status !== 'Done') {
      return { text: 'Overdue', color: 'text-red-600', bg: 'bg-red-50' };
    }
    if (isToday(dueDate)) {
      return { text: 'Due today', color: 'text-orange-600', bg: 'bg-orange-50' };
    }
    if (isTomorrow(dueDate)) {
      return { text: 'Due tomorrow', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    }
    return null;
  };

  const dueDateStatus = getDueDateStatus();

  return (
    <div
      className={`bg-white rounded-xl p-4 border-l-4 ${priority.border} shadow-md hover:shadow-xl transition-all duration-200 cursor-grab active:cursor-grabbing group ${
        isDragging ? 'shadow-2xl ring-4 ring-indigo-200 scale-105 opacity-90' : ''
      }`}
    >
      {/* Drag Handle Indicator */}
      {!isDragging && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex flex-col space-y-0.5">
            <div className="flex space-x-0.5">
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            </div>
            <div className="flex space-x-0.5">
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 pr-6">
          <h4 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
            {task.title}
          </h4>
        </div>
        <div className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm ${priority.bg} ${priority.text}`}>
          <div className={`w-2 h-2 rounded-full ${priority.dot}`}></div>
          <span className="capitalize">{task.priority}</span>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>
      )}

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {task.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-lg font-semibold">
              {tag}
            </span>
          ))}
          {task.tags.length > 3 && (
            <span className="text-xs text-gray-500 font-semibold">+{task.tags.length - 3} more</span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-3">
          {task.assignedTo && (
            <div className="flex items-center space-x-2 text-gray-700">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                {task.assignedTo.name.charAt(0).toUpperCase()}
              </div>
              <span className="font-semibold">{task.assignedTo.name.split(' ')[0]}</span>
            </div>
          )}
          {task.dueDate && (
            <div className={`flex items-center space-x-1.5 ${dueDateStatus ? dueDateStatus.color : 'text-gray-600'}`}>
              <Clock className="w-4 h-4" />
              <span className="font-semibold">
                {dueDateStatus ? dueDateStatus.text : format(new Date(task.dueDate), 'MMM dd')}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Due Date Warning Badge */}
      {dueDateStatus && (
        <div className={`mt-3 px-3 py-1.5 rounded-lg text-xs font-bold ${dueDateStatus.bg} ${dueDateStatus.color} flex items-center space-x-1.5 shadow-sm`}>
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{dueDateStatus.text}</span>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
