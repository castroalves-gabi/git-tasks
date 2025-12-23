import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { X, Plus, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import TaskItem from './TaskItem';

export default function TaskPanel({ 
  date, 
  tasks, 
  onClose, 
  onAddTask, 
  onToggleTask, 
  onEditTask, 
  onDeleteTask,
  isLoading 
}) {
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('medium');
  const [newTaskNotes, setNewTaskNotes] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const formattedDate = format(parseISO(date), "EEEE, d 'de' MMMM", { locale: ptBR });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    
    setIsAdding(true);
    await onAddTask(date, {
      text: newTaskText.trim(),
      priority: newTaskPriority,
      notes: newTaskNotes.trim(),
    });
    
    setNewTaskText('');
    setNewTaskPriority('medium');
    setNewTaskNotes('');
    setShowForm(false);
    setIsAdding(false);
  };

  const pendingTasks = tasks.filter(t => !t.done);
  const completedTasks = tasks.filter(t => t.done);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#30363d]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#21262d] rounded-lg">
            <Calendar className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <h2 className="text-white font-semibold capitalize">{formattedDate}</h2>
            <p className="text-xs text-slate-500">{tasks.length} tarefas</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-slate-400 hover:text-white hover:bg-[#30363d]"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="p-4 max-h-[500px] overflow-y-auto">
        {/* Add task button or form */}
        <AnimatePresence mode="wait">
          {!showForm ? (
            <motion.div
              key="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Button
                onClick={() => setShowForm(true)}
                className="w-full bg-[#21262d] hover:bg-[#30363d] text-slate-300 border border-[#30363d] mb-4"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar tarefa
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleSubmit}
              className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 mb-4 space-y-3"
            >
              <Input
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder="O que você precisa fazer?"
                className="bg-[#161b22] border-[#30363d] text-white placeholder:text-slate-600 focus:ring-blue-500"
                autoFocus
              />
              
              <Select value={newTaskPriority} onValueChange={setNewTaskPriority}>
                <SelectTrigger className="bg-[#161b22] border-[#30363d] text-white">
                  <SelectValue placeholder="Prioridade" />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-[#30363d]">
                  <SelectItem value="low" className="text-green-400">Baixa</SelectItem>
                  <SelectItem value="medium" className="text-amber-400">Média</SelectItem>
                  <SelectItem value="high" className="text-red-400">Alta</SelectItem>
                </SelectContent>
              </Select>
              
              <Textarea
                value={newTaskNotes}
                onChange={(e) => setNewTaskNotes(e.target.value)}
                placeholder="Notas adicionais (opcional)"
                className="bg-[#161b22] border-[#30363d] text-white placeholder:text-slate-600 resize-none h-20"
              />
              
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowForm(false)}
                  className="flex-1 text-slate-400 hover:text-white hover:bg-[#21262d]"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  disabled={!newTaskText.trim() || isAdding}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  {isAdding ? 'Adicionando...' : 'Adicionar'}
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Pending tasks */}
        {pendingTasks.length > 0 && (
          <div className="mb-4">
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
              Pendentes ({pendingTasks.length})
            </h3>
            <div className="space-y-2">
              <AnimatePresence>
                {pendingTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggleTask}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Completed tasks */}
        {completedTasks.length > 0 && (
          <div>
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
              Concluídas ({completedTasks.length})
            </h3>
            <div className="space-y-2">
              <AnimatePresence>
                {completedTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggleTask}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Empty state */}
        {tasks.length === 0 && !showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <div className="w-12 h-12 bg-[#21262d] rounded-full flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-6 h-6 text-slate-600" />
            </div>
            <p className="text-slate-500 text-sm">Nenhuma tarefa para este dia</p>
            <p className="text-slate-600 text-xs mt-1">Clique em "Adicionar tarefa" para começar</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}