import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { format, startOfYear, endOfYear, eachDayOfInterval, getDay, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

function getIntensityLevel(tasks) {
  if (!tasks || tasks.length === 0) return 0;
  const completedCount = tasks.filter(t => t.done).length;
  const totalCount = tasks.length;
  
  if (totalCount === 0) return 0;
  if (completedCount === 0 && totalCount > 0) return 1;
  if (completedCount <= 2) return 2;
  if (completedCount <= 4) return 3;
  return 4;
}

function getIntensityColor(level) {
  const colors = [
    'bg-[#30363d] border border-[#444c56]', // 0 - empty (mais visível)
    'bg-[#0e4429] border border-[#0e4429]', // 1 - has tasks but none done
    'bg-[#006d32] border border-[#006d32]', // 2 - 1-2 done
    'bg-[#26a641] border border-[#26a641]', // 3 - 3-4 done
    'bg-[#39d353] border border-[#39d353]', // 4 - 5+ done
  ];
  return colors[level] || colors[0];
}

export default function YearHeatmap({ year, tasks, selectedDate, onSelectDay }) {
  const calendarData = useMemo(() => {
    const start = startOfYear(new Date(year, 0, 1));
    const end = endOfYear(new Date(year, 0, 1));
    const days = eachDayOfInterval({ start, end });
    
    // Organize into weeks
    const weeks = [];
    let currentWeek = new Array(7).fill(null);
    
    days.forEach((day) => {
      const dayOfWeek = getDay(day);
      const dateStr = format(day, 'yyyy-MM-dd');
      
      if (dayOfWeek === 0 && currentWeek.some(d => d !== null)) {
        weeks.push(currentWeek);
        currentWeek = new Array(7).fill(null);
      }
      
      currentWeek[dayOfWeek] = {
        date: day,
        dateStr,
        tasks: tasks[dateStr] || [],
      };
    });
    
    if (currentWeek.some(d => d !== null)) {
      weeks.push(currentWeek);
    }
    
    return weeks;
  }, [year, tasks]);

  const monthLabels = useMemo(() => {
    const labels = [];
    let currentMonth = -1;
    
    calendarData.forEach((week, weekIndex) => {
      week.forEach(day => {
        if (day && day.date.getMonth() !== currentMonth) {
          currentMonth = day.date.getMonth();
          labels.push({ month: MONTHS[currentMonth], weekIndex });
        }
      });
    });
    
    return labels;
  }, [calendarData]);

  return (
    <div className="w-full overflow-x-auto pb-4">
      <div className="inline-block min-w-max">
        {/* Month labels */}
        <div className="relative flex ml-10 mb-2 text-xs text-slate-500 h-5">
          {monthLabels.map((label, i) => (
            <div
              key={i}
              className="absolute"
              style={{ left: `${label.weekIndex * 14}px` }}
            >
              {label.month}
            </div>
          ))}
        </div>
        
        <div className="flex">
          {/* Weekday labels */}
          <div className="flex flex-col mr-2 text-xs text-slate-500">
            {WEEKDAYS.map((day, i) => (
              <div key={i} className="h-[12px] leading-[12px] text-right pr-1" style={{ marginBottom: '2px' }}>
                {i % 2 === 1 ? day : ''}
              </div>
            ))}
          </div>
          
          {/* Calendar grid */}
          <div className="flex gap-[2px]">
            {calendarData.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-[2px]">
                {week.map((day, dayIndex) => {
                  if (!day) {
                    return <div key={dayIndex} className="w-[12px] h-[12px]" />;
                  }
                  
                  const level = getIntensityLevel(day.tasks);
                  const isSelected = selectedDate && isSameDay(new Date(selectedDate), day.date);
                  const isToday = isSameDay(new Date(), day.date);
                  const taskCount = day.tasks.length;
                  const doneCount = day.tasks.filter(t => t.done).length;
                  
                  return (
                    <motion.button
                      key={dayIndex}
                      whileHover={{ scale: 1.3, zIndex: 10 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onSelectDay(day.dateStr)}
                      className={`
                        w-[12px] h-[12px] rounded-sm cursor-pointer
                        transition-all duration-150 outline-none relative
                        ${getIntensityColor(level)}
                        ${isSelected ? 'ring-2 ring-blue-500 ring-offset-1 ring-offset-[#0d1117] z-10' : ''}
                        ${isToday ? 'ring-1 ring-amber-400' : ''}
                        hover:ring-2 hover:ring-slate-400
                        focus-visible:ring-2 focus-visible:ring-blue-400
                      `}
                      aria-label={`${format(day.date, 'dd MMMM yyyy', { locale: ptBR })} - ${taskCount} tarefas, ${doneCount} concluídas`}
                      title={`${format(day.date, 'dd/MM/yyyy')} - ${taskCount} tarefas`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        
        {/* Legend */}
        <div className="flex items-center justify-end mt-4 gap-2 text-xs text-slate-400">
          <span>Menos</span>
          {[0, 1, 2, 3, 4].map(level => (
            <div
              key={level}
              className={`w-[12px] h-[12px] rounded-sm ${getIntensityColor(level)}`}
            />
          ))}
          <span>Mais</span>
        </div>
      </div>
    </div>
  );
}