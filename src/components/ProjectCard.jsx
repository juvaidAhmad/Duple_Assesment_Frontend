import { useNavigate } from 'react-router-dom';
import { Folder, Users, Calendar, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/projects/${project._id}`)}
      className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 hover:border-primary-200"
    >
      {/* Colored Top Bar */}
      <div 
        className="h-2 w-full"
        style={{ backgroundColor: project.color }}
      />
      
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow"
              style={{ backgroundColor: `${project.color}15` }}
            >
              <Folder className="w-6 h-6" style={{ color: project.color }} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                {project.name}
              </h3>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium mt-1 ${
                project.status === 'active' ? 'bg-green-100 text-green-700' :
                project.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                <div className={`w-1.5 h-1.5 rounded-full mr-1 ${
                  project.status === 'active' ? 'bg-green-500' :
                  project.status === 'completed' ? 'bg-blue-500' :
                  'bg-gray-500'
                }`}></div>
                {project.status}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        {project.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 min-h-[40px]">
            {project.description}
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Users className="w-4 h-4" />
            <span className="font-medium">{project.members?.length || 0}</span>
            <span className="text-gray-500">members</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{format(new Date(project.createdAt), 'MMM dd, yyyy')}</span>
          </div>
        </div>
      </div>

      {/* Hover Effect Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-600/0 group-hover:from-primary-500/5 group-hover:to-primary-600/5 transition-all duration-300 pointer-events-none" />
    </div>
  );
};

export default ProjectCard;
