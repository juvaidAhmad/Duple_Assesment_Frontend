import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { fetchTasksByBoard, createTask, updateTask, reorderTasks } from '../store/slices/taskSlice';
import { fetchProjectById } from '../store/slices/projectSlice';
import { fetchAllUsers } from '../store/slices/userSlice';
import api from '../services/api';
import Layout from '../components/Layout';
import TaskCard from '../components/TaskCard';
import CreateTaskModal from '../components/CreateTaskModal';
import TaskDetailModal from '../components/TaskDetailModal';
import { Plus, ArrowLeft, Filter, Search, X } from 'lucide-react';
import toast from 'react-hot-toast';

const BoardView = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { tasks } = useSelector((state) => state.tasks);
  const { users } = useSelector((state) => state.users);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    priority: '',
    assignedTo: '',
  });
  const [columns, setColumns] = useState([
    { name: 'To Do', color: '#EF4444' },
    { name: 'In Progress', color: '#F59E0B' },
    { name: 'Done', color: '#10B981' }
  ]);

  useEffect(() => {
    dispatch(fetchTasksByBoard(id));
    dispatch(fetchAllUsers());
    
    const boardData = async () => {
      try {
        const response = await api.get(`/boards/${id}`);
        const projectId = response.data.data.board.project._id;
        dispatch(fetchProjectById(projectId));
      } catch (error) {
        console.error('Failed to fetch board data:', error);
      }
    };
    boardData();
  }, [dispatch, id]);

  const getFilteredTasks = () => {
    return tasks.filter(task => {
      // Search filter
      if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase()) &&
          !task.description?.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      
      // Priority filter
      if (filters.priority && task.priority !== filters.priority) {
        return false;
      }
      
      // Assigned user filter
      if (filters.assignedTo && task.assignedTo?._id !== filters.assignedTo) {
        return false;
      }
      
      return true;
    });
  };

  const getTasksByStatus = (status) => {
    const filteredTasks = getFilteredTasks();
    return filteredTasks.filter(task => task.status === status).sort((a, b) => a.order - b.order);
  };

  const clearFilters = () => {
    setFilters({ search: '', priority: '', assignedTo: '' });
  };

  const hasActiveFilters = filters.search || filters.priority || filters.assignedTo;

  const handleDragEnd = async (result) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;

    // If dropped in the same position, do nothing
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const sourceStatus = source.droppableId;
    const destStatus = destination.droppableId;
    const taskId = draggableId;

    // Find the task being moved
    const task = tasks.find(t => t._id === taskId);
    
    if (!task) return;

    try {
      // Update task status if moved to different column
      if (sourceStatus !== destStatus) {
        await dispatch(updateTask({
          id: taskId,
          data: { status: destStatus }
        })).unwrap();
        toast.success(`Task moved to ${destStatus}!`);
      }
      
      // Refresh tasks to get updated order
      dispatch(fetchTasksByBoard(id));
    } catch (error) {
      console.error('Failed to update task:', error);
      toast.error('Failed to update task');
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      await dispatch(createTask({ ...taskData, board: id })).unwrap();
      toast.success('Task created successfully!');
      setIsCreateModalOpen(false);
    } catch (error) {
      toast.error('Failed to create task');
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-indigo-100 p-6">
          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-xl transition-all font-semibold"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Project</span>
            </button>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-bold transition-all shadow-md hover:shadow-lg ${
                  showFilters 
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Filter className="w-5 h-5" />
                <span>Filters</span>
                {hasActiveFilters && (
                  <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {Object.values(filters).filter(v => v).length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 rounded-xl font-bold transition-all shadow-md hover:shadow-lg"
              >
                <Plus className="w-5 h-5" />
                <span>New Task</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-indigo-100 p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Filter Tasks
              </h3>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-red-600 hover:text-red-700 flex items-center space-x-1 font-semibold px-3 py-1.5 hover:bg-red-50 rounded-lg transition-all"
                >
                  <X className="w-4 h-4" />
                  <span>Clear All</span>
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  <Search className="w-4 h-4 inline mr-1" />
                  Search Tasks
                </label>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  placeholder="Search by title or description..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Priority Filter */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Priority Level</label>
                <select
                  value={filters.priority}
                  onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                >
                  <option value="">All Priorities</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              {/* Assigned User Filter */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Assigned To</label>
                <select
                  value={filters.assignedTo}
                  onChange={(e) => setFilters({ ...filters, assignedTo: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                >
                  <option value="">All Users</option>
                  {users.map((user) => (
                    <option key={user._id} value={user._id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="mt-4 px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
              <p className="text-sm font-semibold text-gray-700">
                Showing <span className="text-indigo-600 font-bold">{getFilteredTasks().length}</span> of <span className="text-gray-900 font-bold">{tasks.length}</span> tasks
              </p>
            </div>
          </div>
        )}

        {/* Kanban Board */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {columns.map((column) => (
              <div key={column.name} className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                {/* Column Header */}
                <div 
                  className="px-5 py-4 border-b-4"
                  style={{ borderColor: column.color }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded-full shadow-md"
                        style={{ backgroundColor: column.color }}
                      />
                      <h3 className="font-bold text-gray-900 text-lg">{column.name}</h3>
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-bold rounded-lg">
                      {getTasksByStatus(column.name).length}
                    </span>
                  </div>
                </div>

                {/* Column Content */}
                <Droppable droppableId={column.name}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`p-4 space-y-3 min-h-[500px] transition-all ${
                        snapshot.isDraggingOver ? 'bg-indigo-50/50' : 'bg-gray-50/50'
                      }`}
                    >
                      {getTasksByStatus(column.name).length === 0 ? (
                        <div className="flex items-center justify-center h-32 text-gray-400 text-sm font-medium">
                          No tasks in {column.name.toLowerCase()}
                        </div>
                      ) : (
                        getTasksByStatus(column.name).map((task, index) => (
                          <Draggable key={task._id} draggableId={task._id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                onClick={() => setSelectedTask(task)}
                                className={`transition-all ${
                                  snapshot.isDragging ? 'rotate-2 scale-105' : ''
                                }`}
                              >
                                <TaskCard task={task} isDragging={snapshot.isDragging} />
                              </div>
                            )}
                          </Draggable>
                        ))
                      )}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </div>

      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateTask}
      />

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </Layout>
  );
};

export default BoardView;
