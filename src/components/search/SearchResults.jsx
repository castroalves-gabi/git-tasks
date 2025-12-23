import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Search, Calendar, CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

const priorityColors = {
  low: 'bg-green-500',
  medium: 'bg-amber-500',
  high: 'bg-red-500',
};

export default function SearchResults({ results, searchQuery, onSelectDate }) {
  if (!searchQuery.trim()) return null;

  const filteredResults = results.filter(task => 
    task.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (task.notes && task.notes.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 mb-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Search className="w-4 h-4 text-slate-500" />
        <span className="text-sm text-slate-400">
          {filteredResults.length} resultado{filteredResults.length !== 1 ? 's' : ''} para "{searchQuery}"
        </span>
      </div>

      {filteredResults.length === 0 ? (
        <p className="text-slate-500 text-center py-4">Nenhuma tarefa encontrada</p>
      ) : (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          <AnimatePresence>
            {filteredResults.slice(0, 10).map((task) => (
              <motion.button
                key={task.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => onSelectDate(task.date)}
                className="w-full text-left bg-[#0d1117] hover:bg-[#21262d] border border-[#30363d] rounded-lg p-3 transition-colors"
              >
                <div className="flex items-start gap-3">
                  {task.done ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "text-sm truncate",
                      task.done ? "text-slate-500 line-through" : "text-white"
                    )}>
                      {task.text}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="w-3 h-3 text-slate-600" />
                      <span className="text-xs text-slate-500">
                        {format(parseISO(task.date), "d 'de' MMM, yyyy", { locale: ptBR })}
                      </span>
                      <span className={cn(
                        "w-2 h-2 rounded-full",
                        priorityColors[task.priority || 'medium']
                      )} />
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
          
          {filteredResults.length > 10 && (
            <p className="text-xs text-slate-600 text-center pt-2">
              +{filteredResults.length - 10} resultados não exibidos
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}