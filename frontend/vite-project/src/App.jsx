import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import axiosClient from './api/axiosClient';
import Beams from './components/Beams';

const App = () => {
  const fetchTasks = async () => {
    try {
      const response = await axiosClient.get('/');
      setTasks(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching tasks.', err);
      setError('Failed to fetch tasks. Make sure your backend is running.');
      setLoading(false);
    }
  };
  
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (taskData) => {
    try {
      const response = await axiosClient.post('/', taskData);

      setTasks([response.data, ...tasks]);
    } catch (err) {
      console.error('Error adding task:', err);
      setError('Failed to add task.');
    }
  };

  const handleToggleComplete = async (id, currentStatus) => {
    try {
      const response = await axiosClient.put(`/${id}`, {
        completed: !currentStatus,
      });

      setTasks(tasks.map((task) => (task._id === id ? response.data : task)));
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await axiosClient.delete(`/${id}`);

      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      
      <div className="fixed inset-0 w-full h-full -z-10">
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />
      </div>
      
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold text-white tracking-tight ">Task Manager Workspace</h1>
        </header>
        
        <TaskForm onAdd={handleAddTask} />
        
        {loading && (
          <div className="text-center py-6 text-gray-500 font-medium">
            Loading workspace layout...
          </div>
        )}
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}
        
        {!loading && !error && (
          <TaskList 
            tasks={tasks} 
            onToggle={handleToggleComplete} 
            onDelete={handleDeleteTask} 
          />
        )}
      </div>
    </div>
  );
};

export default App;