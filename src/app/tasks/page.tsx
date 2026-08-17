import React from 'react';
import Link from 'next/link';
import { Plus, CheckCircle2, Circle, Clock } from 'lucide-react';
import { format, isPast, isToday } from 'date-fns';

// Mock data
const mockTasks = [
  { id: '1', title: 'Bio reading', subject: 'Biology', dueDate: new Date(Date.now() + 86400000 * 2), done: false, sessionCount: 2 },
  { id: '2', title: 'Calc set', subject: 'Math', dueDate: new Date(Date.now() + 86400000 * 4), done: false, sessionCount: 0 },
  { id: '3', title: 'History notes', subject: 'History', dueDate: new Date(Date.now() - 86400000), done: true, sessionCount: 1 },
];

export default function TasksPage() {
  return (
    <div className="max-w-5xl mx-auto w-full p-6 md:p-8 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl text-ink">Tasks</h1>
        <Link
          href="/tasks/new"
          className="flex items-center gap-2 bg-flow-violet text-white px-4 py-2 rounded-lg font-medium hover:bg-flow-violet/90 transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Add Task</span>
        </Link>
      </header>

      <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
        {mockTasks.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-muted mb-4">No tasks yet — add your first one</p>
            <Link href="/tasks/new" className="text-flow-violet font-medium hover:underline">
              Create a Task
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {mockTasks.map((task) => {
              const overdue = !task.done && isPast(task.dueDate) && !isToday(task.dueDate);

              return (
                <li key={task.id} className="group relative">
                  <Link href={`/tasks/${task.id}/edit`} className="absolute inset-0 z-0" aria-label={`Edit ${task.title}`} />
                  <div className="relative z-10 flex items-center justify-between p-4 hover:bg-paper/50 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <button className="text-muted hover:text-flow-violet transition-colors z-20">
                        {task.done ? (
                          <CheckCircle2 size={24} className="text-moss" />
                        ) : (
                          <Circle size={24} />
                        )}
                      </button>
                      <div>
                        <p className={`font-serif text-lg ${task.done ? 'line-through text-muted' : 'text-ink'}`}>
                          {task.title}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs font-medium px-2 py-0.5 bg-paper text-muted rounded">
                            {task.subject}
                          </span>
                          <span className={`text-xs flex items-center gap-1 ${overdue ? 'text-error font-medium' : 'text-muted'}`}>
                            <Clock size={12} />
                            {task.done ? 'Done' : `Due ${format(task.dueDate, 'MMM d')}`}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted">
                      <span className="font-mono bg-paper px-2 py-1 rounded">
                        {task.sessionCount} {task.sessionCount === 1 ? 'session' : 'sessions'}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
