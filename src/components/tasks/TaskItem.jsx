import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MoreHorizontal, Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const priorityColors = {
  low: 'bg-green-500',
  medium: 'bg-amber-500',
  high: 'bg-red-500',
};

const priorityLabels = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
};

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editNotes, setEditNotes] = useState(task.notes || '');
  const [showNotes, setShowNotes] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggle = async () => {
    setIsUpdating(true);
    await onToggle(task.id, !task.done);
    setIsUpdating(false);
  };

  const handleSaveEdit = async () => {
    if (!editText.trim()) return;
    setIsUpdating(true);
    await onEdit(task.id, { text: editText.trim(), notes: editNotes.trim() });
    setIsEditing(false);
    setIsUpdating(false);
  };

  const handleDelete = async () => {
    setIsUpdating(true);
    await onDelete(task.id);
  };

  if (isEditing) {
    return (
      <motion.div
        layout
        className="bg-[#0d1117] border border-[#30363d] rounded-lg p-3 space-y-2"
      >
        <Input
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="bg-[#161b22] border-[#30363d] text-white"
          autoFocus
        />
        <Textarea
          value={editNotes}
          onChange={(e) => setEditNotes(e.target.value)}
          placeholder="Notas..."
          className="bg-[#161b22] border-[#30363d] text-white resize-none h-16"
        />
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(false)}
            className="text-slate-400 hover:text-white"
          >
            Cancelar
          </Button>
          <Button
            size="sm"
            onClick={handleSaveEdit}
            disabled={isUpdating}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Salvar
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={cn(
        "bg-[#0d1117] border border-[#30363d] rounded-lg p-3 group transition-colors",
        task.done && "opacity-60"
      )}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          disabled={isUpdating}
          className={cn(
            "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 mt-0.5",
            task.done 
              ? "bg-green-600 border-green-600" 
              : "border-[#30363d] hover:border-green-500",
            isUpdating && "opacity-50"
          )}
          aria-label={task.done ? "Marcar como pendente" : "Marcar como concluída"}
        >
          {task.done && <Check className="w-3 h-3 text-white" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={cn(
              "text-sm text-white",
              task.done && "line-through text-slate-500"
            )}>
              {task.text}
            </span>
            <span className={cn(
              "w-2 h-2 rounded-full flex-shrink-0",
              priorityColors[task.priority || 'medium']
            )} title={priorityLabels[task.priority || 'medium']} />
          </div>
          
          {/* Notes toggle */}
          {task.notes && (
            <button
              onClick={() => setShowNotes(!showNotes)}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-400 mt-1"
            >
              {showNotes ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              {showNotes ? 'Ocultar notas' : 'Ver notas'}
            </button>
          )}
          
          {showNotes && task.notes && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-xs text-slate-500 mt-2 bg-[#161b22] rounded p-2"
            >
              {task.notes}
            </motion.p>
          )}
        </div>

        {/* Actions */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-white h-8 w-8"
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-[#161b22] border-[#30363d]">
            <DropdownMenuItem
              onClick={() => setIsEditing(true)}
              className="text-slate-300 focus:bg-[#21262d] focus:text-white cursor-pointer"
            >
              <Pencil className="w-4 h-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={handleDelete}
              className="text-red-400 focus:bg-red-900/20 focus:text-red-400 cursor-pointer"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Excluir
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.div>
  );
}