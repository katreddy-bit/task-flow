// frontend/src/App.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import type { Task } from './types';
import { CheckCircle, Circle, Trash2, Plus, Edit2, Save, X } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  
  // NEW: State to track which task is being edited
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:3000/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const addTask = async () => {
    if (!newTaskTitle.trim()) return;
    try {
      const response = await axios.post('http://localhost:3000/tasks', {
        title: newTaskTitle,
      });
      setTasks([...tasks, response.data]);
      setNewTaskTitle('');
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const toggleTask = async (id: number, currentStatus: boolean) => {
    try {
      await axios.patch(`http://localhost:3000/tasks/${id}`, {
        isCompleted: !currentStatus,
      });
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      ));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/tasks/${id}`);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  // NEW: Start editing mode
  const startEditing = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  // NEW: Save the edited title
  const saveEdit = async (id: number) => {
    if (!editTitle.trim()) return;
    try {
      await axios.patch(`http://localhost:3000/tasks/${id}`, {
        title: editTitle,
      });
      
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, title: editTitle } : task
      ));
      setEditingId(null); // Stop editing
    } catch (error) {
      console.error('Error saving edit:', error);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen pt-20 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">TaskFlow</h1>

        {/* Input Area */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="What needs to be done?"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
          />
          <button onClick={addTask} className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition">
            <Plus size={24} />
          </button>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className={`flex items-center justify-between p-3 rounded-lg border ${task.isCompleted ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100'}`}>
              
              {/* If this task is being edited, show Input Field */}
              {editingId === task.id ? (
                <div className="flex items-center gap-2 flex-1">
                  <input 
                    autoFocus
                    type="text" 
                    value={editTitle} 
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="flex-1 border border-blue-300 rounded px-2 py-1 focus:outline-none"
                  />
                  <button onClick={() => saveEdit(task.id)} className="text-green-600 hover:bg-green-100 p-1 rounded"><Save size={18} /></button>
                  <button onClick={() => setEditingId(null)} className="text-gray-500 hover:bg-gray-100 p-1 rounded"><X size={18} /></button>
                </div>
              ) : (
                /* Otherwise, show standard View */
                <>
                  <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => toggleTask(task.id, task.isCompleted)}>
                    {task.isCompleted ? <CheckCircle className="text-green-500" /> : <Circle className="text-gray-400" />}
                    <span className={`${task.isCompleted ? 'line-through text-gray-400' : 'text-gray-700'}`}>{task.title}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button onClick={() => startEditing(task)} className="text-blue-400 hover:text-blue-600 transition p-1 hover:bg-blue-50 rounded">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => deleteTask(task.id)} className="text-red-400 hover:text-red-600 transition p-1 hover:bg-red-50 rounded">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;