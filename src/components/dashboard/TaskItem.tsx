
"use client"

import React from 'react';
import { Task } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash2, Calendar, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const isOverdue = new Date(task.dueDate) < new Date() && !task.isCompleted;

  return (
    <div className={cn(
      "group flex items-center justify-between p-4 bg-white rounded-2xl border border-transparent hover:border-primary/30 transition-all shadow-sm hover:shadow-md",
      task.isCompleted && "opacity-60 bg-slate-50"
    )}>
      <div className="flex items-center gap-4 flex-1">
        <Checkbox 
          checked={task.isCompleted} 
          onCheckedChange={() => onToggle(task.id)}
          className="w-6 h-6 rounded-full border-2 border-primary data-[state=checked]:bg-primary"
        />
        <div className="flex flex-col gap-1">
          <h3 className={cn(
            "font-semibold text-lg transition-all",
            task.isCompleted && "line-through text-muted-foreground"
          )}>
            {task.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {format(new Date(task.dueDate), 'MMM d, h:mm a')}
              {isOverdue && <span className="text-destructive font-bold ml-1">Overdue</span>}
            </span>
            <span className="flex items-center gap-1 bg-secondary px-2 py-0.5 rounded-full">
              <Tag className="w-3 h-3" />
              {task.category}
            </span>
          </div>
        </div>
      </div>

      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive hover:bg-destructive/10"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
