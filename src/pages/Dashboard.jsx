import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchProjects, createProject } from '../store/slices/projectSlice';
import { fetchTasks } from '../store/slices/taskSlice';
import Layout from '../components/Layout';
import ProjectCard from '../components/ProjectCard';
import TaskCard from '../components/TaskCard';
import CreateProjectModal from '../components/CreateProjectModal';
import TaskDetailModal from '../components/TaskDetailModal';
import { Plus, FolderOpen, CheckSquare, Clock, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { projects, loading } = useSelector((state) => state.projects);
  const { tasks } = useSelector((state) => state.tasks);
  const { user: currentUser } = useSelector((state) => state.auth);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      dispatch(fetchProjects());
    } else {
      // Fetch tasks assigned to the current user
      dispatch(fetchTasks({ assignedTo: currentUser?._id }));
    }
  }, [dispatch, currentUser]);

  const handleCreateProject = async (projectData) => {
    try {
      const result = await dispatch(createProject(projectData)).unwrap();
      toast.success('Project created successfully!');
      setIsModalOpen(false);
      navigate(`/projects/${result._id}`);
    } catch (error) {
      toast.error('Failed to create project');
    }
  };

  // Get tasks by status for regular users
  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  // If user is not admin, show assigned tasks
  if (currentUser?.role !== 'admin') {
    const todoTasks = getTasksByStatus('To Do');
    const inProgressTasks = getTasksByStatus('In Progress');
    const doneTasks = getTasksByStatus('Done');

    return (
      <Layout>
        <div className="space-y-6">
          {/* Page Header */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-indigo-100 p-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-xl">
                <CheckSquare className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  My Assigned Tasks
                </h1>
                <p className="text-gray-600 mt-1 font-medium">Tasks assigned to you across all projects</p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-red-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">To Do</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{todoTasks.length}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-orange-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">In Progress</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{inProgressTasks.length}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-green-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Completed</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{doneTasks.length}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                  <CheckSquare className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Tasks Grid */}
          {tasks.length === 0 ? (
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-16 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <CheckSquare className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">No tasks assigned yet</h3>
              <p className="text-gray-600 text-lg">Contact your administrator to get tasks assigned to you</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* To Do Column */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                <div className="px-5 py-4 border-b-4 border-red-500">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 rounded-full bg-red-500 shadow-md"></div>
                      <h3 className="font-bold text-gray-900 text-lg">To Do</h3>
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-bold rounded-lg">
                      {todoTasks.length}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-3 min-h-[400px] bg-gray-50/50">
                  {todoTasks.length === 0 ? (
                    <div className="flex items-center justify-center h-32 text-gray-400 text-sm font-medium">
                      No tasks to do
                    </div>
                  ) : (
                    todoTasks.map((task) => (
                      <div key={task._id} onClick={() => setSelectedTask(task)}>
                        <TaskCard task={task} />
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* In Progress Column */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                <div className="px-5 py-4 border-b-4 border-orange-500">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 rounded-full bg-orange-500 shadow-md"></div>
                      <h3 className="font-bold text-gray-900 text-lg">In Progress</h3>
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-bold rounded-lg">
                      {inProgressTasks.length}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-3 min-h-[400px] bg-gray-50/50">
                  {inProgressTasks.length === 0 ? (
                    <div className="flex items-center justify-center h-32 text-gray-400 text-sm font-medium">
                      No tasks in progress
                    </div>
                  ) : (
                    inProgressTasks.map((task) => (
                      <div key={task._id} onClick={() => setSelectedTask(task)}>
                        <TaskCard task={task} />
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Done Column */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                <div className="px-5 py-4 border-b-4 border-green-500">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 rounded-full bg-green-500 shadow-md"></div>
                      <h3 className="font-bold text-gray-900 text-lg">Done</h3>
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-bold rounded-lg">
                      {doneTasks.length}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-3 min-h-[400px] bg-gray-50/50">
                  {doneTasks.length === 0 ? (
                    <div className="flex items-center justify-center h-32 text-gray-400 text-sm font-medium">
                      No completed tasks
                    </div>
                  ) : (
                    doneTasks.map((task) => (
                      <div key={task._id} onClick={() => setSelectedTask(task)}>
                        <TaskCard task={task} />
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {selectedTask && (
          <TaskDetailModal
            task={selectedTask}
            onClose={() => setSelectedTask(null)}
          />
        )}
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-indigo-100 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                <FolderOpen className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  My Projects
                </h1>
                <p className="text-gray-600 mt-1 font-medium">Manage and track your projects</p>
              </div>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5" />
              <span>New Project</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-16 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FolderOpen className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No projects yet</h3>
            <p className="text-gray-600 mb-8 text-lg">Get started by creating your first project</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5" />
              <span>Create Your First Project</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateProject}
      />
    </Layout>
  );
};

export default Dashboard;
