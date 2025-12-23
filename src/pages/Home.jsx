import React, { useState, useMemo, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';

import { ToastProvider, useToast } from '../components/ui/Toast';
import Header from '../components/layout/Header';
import StatsBar from '../components/stats/StatsBar';
import YearHeatmap from '../components/heatmap/YearHeatmap';
import TaskPanel from '../components/tasks/TaskPanel';
import SearchResults from '../components/search/SearchResults';

// Funções mock para substituir base44
const mockTasks = [
  { id: 1, date: '2025-12-23', title: 'Tarefa de exemplo', done: false },
  { id: 2, date: '2025-12-24', title: 'Outra tarefa', done: true },
];

const TaskAPI = {
  filter: async () => mockTasks,
  create: async (task) => ({ ...task, id: Date.now() }),
  update: async (id, data) => ({ id, ...data }),
  delete: async (id) => ({ success: true }),
};

function HomeContent() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear());
  const [searchQuery, setSearchQuery] = useState('');

  const { addToast } = useToast();
  const queryClient = useQueryClient();

  // Fetch all tasks
  const { data: tasks = [], isLoading: tasksLoading } = useQuery({
    queryKey: ['tasks', year],
    queryFn: async () => TaskAPI.filter({ year }),
  });

  // Group tasks by date
  const tasksByDate = useMemo(() => {
    const grouped = {};
    tasks.forEach(task => {
      if (!grouped[task.date]) grouped[task.date] = [];
      grouped[task.date].push(task);
    });
    return grouped;
  }, [tasks]);

  const allTasks = useMemo(() => tasks, [tasks]);

  // Mutations
  const addTaskMutation = useMutation({
    mutationFn: async ({ date, taskData }) => TaskAPI.create({ ...taskData, date, year, done: false }),
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks', year]);
      addToast('Tarefa adicionada', 'success');
    },
    onError: () => addToast('Erro ao adicionar tarefa', 'error'),
  });

  const toggleTaskMutation = useMutation({
    mutationFn: async ({ id, done }) => TaskAPI.update(id, { done }),
    onMutate: async ({ id, done }) => {
      await queryClient.cancelQueries(['tasks', year]);
      const previousTasks = queryClient.getQueryData(['tasks', year]);
      queryClient.setQueryData(['tasks', year], (old) =>
        old ? old.map(task => task.id === id ? { ...task, done } : task) : []
      );
      return { previousTasks };
    },
    onError: (err, variables, context) => {
      if (context?.previousTasks) queryClient.setQueryData(['tasks', year], context.previousTasks);
      addToast('Erro ao atualizar tarefa', 'error');
    },
    onSettled: () => queryClient.invalidateQueries(['tasks', year]),
  });

  const editTaskMutation = useMutation({
    mutationFn: async ({ id, data }) => TaskAPI.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries(['tasks', year]);
      const previousTasks = queryClient.getQueryData(['tasks', year]);
      queryClient.setQueryData(['tasks', year], (old) =>
        old ? old.map(task => task.id === id ? { ...task, ...data } : task) : []
      );
      return { previousTasks };
    },
    onError: (err, variables, context) => {
      if (context?.previousTasks) queryClient.setQueryData(['tasks', year], context.previousTasks);
      addToast('Erro ao editar tarefa', 'error');
    },
    onSuccess: () => addToast('Tarefa atualizada', 'success'),
    onSettled: () => queryClient.invalidateQueries(['tasks', year]),
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (id) => TaskAPI.delete(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries(['tasks', year]);
      const previousTasks = queryClient.getQueryData(['tasks', year]);
      queryClient.setQueryData(['tasks', year], (old) => old ? old.filter(task => task.id !== id) : []);
      return { previousTasks };
    },
    onError: (err, variables, context) => {
      if (context?.previousTasks) queryClient.setQueryData(['tasks', year], context.previousTasks);
      addToast('Erro ao excluir tarefa', 'error');
    },
    onSuccess: () => addToast('Tarefa excluída', 'success'),
    onSettled: () => queryClient.invalidateQueries(['tasks', year]),
  });

  // Handlers
  const handleAddTask = useCallback(async (date, taskData) => {
    await addTaskMutation.mutateAsync({ date, taskData });
  }, [addTaskMutation]);

  const handleToggleTask = useCallback(async (id, done) => {
    await toggleTaskMutation.mutateAsync({ id, done });
  }, [toggleTaskMutation]);

  const handleEditTask = useCallback(async (id, data) => {
    await editTaskMutation.mutateAsync({ id, data });
  }, [editTaskMutation]);

  const handleDeleteTask = useCallback(async (id) => {
    await deleteTaskMutation.mutateAsync(id);
  }, [deleteTaskMutation]);

  return (
    <div className="min-h-screen bg-[#0d1117]">
      <Header
        year={year}
        onYearChange={setYear}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        userEmail="email@exemplo.com" // sem autenticação
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <StatsBar tasks={tasksByDate} year={year} />

        <AnimatePresence>
          {searchQuery && (
            <SearchResults
              results={allTasks}
              searchQuery={searchQuery}
              onSelectDate={(date) => {
                setSelectedDate(date);
                setSearchQuery('');
              }}
            />
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">
              Contribuições em {year}
            </h2>

            {tasksLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-6 h-6 text-green-500 animate-spin" />
              </div>
            ) : (
              <YearHeatmap
                year={year}
                tasks={tasksByDate}
                selectedDate={selectedDate}
                onSelectDay={setSelectedDate}
              />
            )}
          </div>

          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {selectedDate ? (
                <TaskPanel
                  key={selectedDate}
                  date={selectedDate}
                  tasks={tasksByDate[selectedDate] || []}
                  onClose={() => setSelectedDate(null)}
                  onAddTask={handleAddTask}
                  onToggleTask={handleToggleTask}
                  onEditTask={handleEditTask}
                  onDeleteTask={handleDeleteTask}
                  isLoading={addTaskMutation.isPending}
                />
              ) : (
                <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-[#21262d] rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <h3 className="text-white font-medium mb-2">Selecione um dia</h3>
                  <p className="text-slate-500 text-sm">
                    Clique em qualquer dia do calendário para ver e gerenciar suas tarefas
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Erro capturado pelo ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-red-50">
          <div className="text-center">
            <h1 className="text-red-600 font-bold text-lg">Ocorreu um erro no app</h1>
            <pre className="text-red-400">{this.state.error?.message}</pre>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const queryClient = new QueryClient();

export default function Home() {
  return (
    <ToastProvider>
        <ErrorBoundary>
            <QueryClientProvider client={queryClient}>
                <HomeContent />
            </QueryClientProvider>
        </ErrorBoundary>
    </ToastProvider>
  );
}
