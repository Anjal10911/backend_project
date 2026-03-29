import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import TaskForm from '../components/TaskForm';
import { LogOut, Plus, Trash2, Edit2, CheckCircle, Clock } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeForm = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Welcome, {user?.name} {user?.role === 'admin' && <span className="badge">Admin</span>}</h1>
          <button className="btn-logout" onClick={logout}><LogOut size={18} /> Logout</button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="main-header">
          <h2>Your Tasks</h2>
          <button className="btn-primary flex-center" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} /> New Task
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">No tasks found. Create one to get started!</div>
        ) : (
          <div className="task-grid">
            {tasks.map(task => (
              <div className="task-card" key={task._id}>
                <div className="task-header">
                  <h3>{task.title}</h3>
                  <div className={`status-badge ${task.status}`}>
                    {task.status === 'completed' ? <CheckCircle size={14}/> : <Clock size={14}/>}
                    <span>{task.status}</span>
                  </div>
                </div>
                <p className="task-desc">{task.description}</p>
                {user.role === 'admin' && task.userId && (
                  <div className="task-meta">User: {task.userId.name || task.userId.email}</div>
                )}
                <div className="task-actions">
                  <button className="btn-icon text-blue" onClick={() => handleEdit(task)}><Edit2 size={16}/></button>
                  <button className="btn-icon text-red" onClick={() => handleDelete(task._id)}><Trash2 size={16}/></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <TaskForm task={editingTask} onClose={closeForm} onSave={fetchTasks} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
