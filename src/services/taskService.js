let idCounter = 1;

export const getTasksByYear = async (year) => {
  const stored = JSON.parse(localStorage.getItem('tasks') || '[]');
  return stored.filter(t => t.year === year);
};

export const addTask = async (task) => {
  const stored = JSON.parse(localStorage.getItem('tasks') || '[]');
  task.id = idCounter++;
  stored.push(task);
  localStorage.setItem('tasks', JSON.stringify(stored));
  return task;
};

export const updateTask = async (id, updates) => {
  const stored = JSON.parse(localStorage.getItem('tasks') || '[]');
  const index = stored.findIndex(t => t.id === id);
  if (index >= 0) {
    stored[index] = { ...stored[index], ...updates };
    localStorage.setItem('tasks', JSON.stringify(stored));
  }
};

export const deleteTask = async (id) => {
  const stored = JSON.parse(localStorage.getItem('tasks') || '[]');
  const filtered = stored.filter(t => t.id !== id);
  localStorage.setItem('tasks', JSON.stringify(filtered));
};
