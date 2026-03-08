import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjectById } from '../store/slices/projectSlice';
import { fetchBoardsByProject, createBoard } from '../store/slices/boardSlice';
import Layout from '../components/Layout';
import { Plus, LayoutGrid, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const ProjectDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentProject } = useSelector((state) => state.projects);
  const { boards } = useSelector((state) => state.boards);
  const [showCreateBoard, setShowCreateBoard] = useState(false);
  const [boardName, setBoardName] = useState('');

  useEffect(() => {
    dispatch(fetchProjectById(id));
    dispatch(fetchBoardsByProject(id));
  }, [dispatch, id]);

  const handleCreateBoard = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createBoard({ name: boardName, project: id })).unwrap();
      toast.success('Board created successfully!');
      setBoardName('');
      setShowCreateBoard(false);
    } catch (error) {
      toast.error('Failed to create board');
    }
  };

  if (!currentProject) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Dashboard</span>
      </button>

      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${currentProject.color}20` }}
          >
            <LayoutGrid className="w-8 h-8" style={{ color: currentProject.color }} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{currentProject.name}</h1>
            <p className="text-gray-600">{currentProject.description}</p>
          </div>
        </div>
      </div>

      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-900">Boards</h2>
        <button
          onClick={() => setShowCreateBoard(true)}
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>New Board</span>
        </button>
      </div>

      {showCreateBoard && (
        <form onSubmit={handleCreateBoard} className="card mb-6">
          <input
            type="text"
            value={boardName}
            onChange={(e) => setBoardName(e.target.value)}
            className="input mb-3"
            placeholder="Board name"
            required
            autoFocus
          />
          <div className="flex space-x-2">
            <button type="submit" className="btn btn-primary">Create</button>
            <button
              type="button"
              onClick={() => setShowCreateBoard(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {boards.map((board) => (
          <div
            key={board._id}
            onClick={() => navigate(`/boards/${board._id}`)}
            className="card hover:shadow-lg transition-shadow cursor-pointer"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{board.name}</h3>
            {board.description && (
              <p className="text-sm text-gray-600">{board.description}</p>
            )}
            <div className="mt-4 flex space-x-2">
              {board.columns?.map((col, idx) => (
                <div
                  key={idx}
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: col.color }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default ProjectDetail;
