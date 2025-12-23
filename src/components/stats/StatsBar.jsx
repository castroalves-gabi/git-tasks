import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ListTodo, Flame, TrendingUp } from 'lucide-react';

function StatCard({ icon: Icon, label, value, subValue, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 flex items-center gap-4"
    >
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-xs text-slate-500">{label}</p>
        {subValue && <p className="text-xs text-slate-600 mt-0.5">{subValue}</p>}
      </div>
    </motion.div>
  );
}

export default function StatsBar({ tasks, year }) {
  const stats = useMemo(() => {
    const allTasks = Object.values(tasks).flat();
    const totalTasks = allTasks.length;
    const completedTasks = allTasks.filter(t => t.done).length;
    const pendingTasks = totalTasks - completedTasks;
    
    // Calculate current streak
    const today = new Date();
    let streak = 0;
    let currentDate = new Date(today);
    
    while (true) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const dayTasks = tasks[dateStr] || [];
      const hasCompleted = dayTasks.some(t => t.done);
      
      if (hasCompleted) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else if (currentDate.toDateString() !== today.toDateString()) {
        break;
      } else {
        currentDate.setDate(currentDate.getDate() - 1);
      }
      
      if (currentDate.getFullYear() < year) break;
    }
    
    // Calculate completion rate
    const completionRate = totalTasks > 0 
      ? Math.round((completedTasks / totalTasks) * 100) 
      : 0;
    
    // Count active days
    const activeDays = Object.keys(tasks).filter(date => {
      const dayTasks = tasks[date];
      return dayTasks && dayTasks.some(t => t.done);
    }).length;
    
    return { totalTasks, completedTasks, pendingTasks, streak, completionRate, activeDays };
  }, [tasks, year]);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      <StatCard
        icon={CheckCircle2}
        label="Concluídas"
        value={stats.completedTasks}
        subValue={`de ${stats.totalTasks} tarefas`}
        color="bg-green-600"
      />
      <StatCard
        icon={ListTodo}
        label="Pendentes"
        value={stats.pendingTasks}
        subValue={`${stats.completionRate}% taxa de conclusão`}
        color="bg-amber-600"
      />
      <StatCard
        icon={Flame}
        label="Sequência Atual"
        value={`${stats.streak} dias`}
        subValue="de produtividade"
        color="bg-orange-600"
      />
      <StatCard
        icon={TrendingUp}
        label="Dias Ativos"
        value={stats.activeDays}
        subValue={`em ${year}`}
        color="bg-blue-600"
      />
    </div>
  );
}