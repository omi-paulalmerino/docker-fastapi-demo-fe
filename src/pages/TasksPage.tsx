import React, { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

interface Label {
  id: number;
  name: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  labels?: Label[];
}

const TasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axiosClient.get('/tasks');
        setTasks(res.data);
      } catch (err) {
        console.error('Failed to fetch tasks', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2>Your Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <ul className="list-group">
          {tasks.map((task) => (
            <li key={task.id} className="list-group-item">
              <strong>{task.title}</strong>
              <p>{task.description}</p>

              {task.labels && task.labels.length > 0 && (
                <div className="mt-2">
                  {task.labels.map((label) => (
                    <span
                      key={label.id}
                      className="badge bg-primary me-1"
                      style={{ fontSize: '0.8rem' }}
                    >
                      {label.name}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TasksPage;
