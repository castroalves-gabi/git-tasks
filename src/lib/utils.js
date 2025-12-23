// utils.js

// Gera um ID único (para tarefas temporárias ou testes)
export const generateId = (() => {
  let counter = 1;
  return () => counter++;
})();

// Formata uma data no padrão YYYY-MM-DD
export const formatDate = (date) => {
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

// Filtra tarefas por texto (case-insensitive)
export const filterTasksByQuery = (tasks, query) => {
  if (!query) return tasks;
  const lowerQuery = query.toLowerCase();
  return tasks.filter(task => task.text.toLowerCase().includes(lowerQuery));
};

// Agrupa tarefas por data
export const groupTasksByDate = (tasks) => {
  return tasks.reduce((acc, task) => {
    acc[task.date] = acc[task.date] || [];
    acc[task.date].push(task);
    return acc;
  }, {});
};

// Retorna contagem de tarefas concluídas e totais
export const getTaskStats = (tasks) => {
  const flatTasks = Object.values(tasks).flat();
  const doneCount = flatTasks.filter(t => t.done).length;
  return {
    total: flatTasks.length,
    done: doneCount
  };
};

// Retorna o nome do mês abreviado (Jan, Feb, ...)
export const getMonthAbbr = (date) => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months[new Date(date).getMonth()];
};

// utils.js
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

