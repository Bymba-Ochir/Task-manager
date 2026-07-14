// frontend/src/components/TaskList.jsx
import { useEffect, useState } from 'react';
import { taskApi } from '../api';

const STATUS_LABELS = {
  todo: 'Хийх',
  in_progress: 'Хийгдэж байна',
  done: 'Дууссан',
};

export default function TaskList({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const data = await taskApi.getAll();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const newTask = await taskApi.create({ title, description });
      setTasks([newTask, ...tasks]);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(task, newStatus) {
    try {
      const updated = await taskApi.update(task.id, { ...task, status: newStatus });
      setTasks(tasks.map((t) => (t.id === task.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await taskApi.delete(id);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Ачаалж байна...</p>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Миний Task-ууд</h2>
        <button onClick={onLogout} className="logout-btn">
          Гарах
        </button>
      </div>

      <form onSubmit={handleCreate} className="task-form">
        <input
          type="text"
          placeholder="Task гарчиг"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Тайлбар (заавал биш)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Нэмэх</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul className="task-list">
        {tasks.length === 0 && <p>Одоогоор task алга. Дээрээс нэмээрэй!</p>}
        {tasks.map((task) => (
          <li key={task.id} className={`task-item status-${task.status}`}>
            <div className="task-content">
              <strong>{task.title}</strong>
              {task.description && <p>{task.description}</p>}
            </div>
            <div className="task-actions">
              <select value={task.status} onChange={(e) => handleStatusChange(task, e.target.value)}>
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <button onClick={() => handleDelete(task.id)} className="delete-btn">
                Устгах
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
