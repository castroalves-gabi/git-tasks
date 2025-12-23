import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/layout/Header';
import TaskPanel from './components/tasks/TaskPanel';
import YearHeatmap from './components/heatmap/YearHeatmap';
import StatsBar from './components/stats/StatsBar';
import SearchResults from './components/search/SearchResults';
import Home from './pages/Home';
import { getTasksByYear, addTask, updateTask, deleteTask } from './services/taskService';

export default function App() {
  
  const [year, setYear] = useState(new Date().getFullYear());
  const [tasks, setTasks] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchTasks = async () => {
    const data = await getTasksByYear(year);
    const grouped = data.reduce((acc, task) => {
      acc[task.date] = acc[task.date] || [];
      acc[task.date].push(task);
      return acc;
    }, {});
    setTasks(grouped);
  };

  useEffect(() => { fetchTasks(); }, [year]);

  const handleAddTask = async (date, task) => {
    const newTask = { ...task, date, year, done: false };
    await addTask(newTask);
    fetchTasks();
  };

  const handleToggleTask = async (id, done) => {
    await updateTask(id, { done });
    fetchTasks();
  };

  const handleEditTask = async (id, updates) => {
    await updateTask(id, updates);
    fetchTasks();
  };

  const handleDeleteTask = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  return (
    <div>
      <Home />
    </div>

)}

