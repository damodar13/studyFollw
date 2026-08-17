import React from 'react';
import Link from 'next/link';
import { Plus, CheckCircle2, Circle } from 'lucide-react';
import { FlowRing } from '@/components/ui/FlowRing';

// Mock data
const mockTasks = [
  { id: '1', title: 'Bio reading', subject: 'Biology', done: false },
  { id: '2', title: 'Calc problem set', subject: 'Math', done: false },
  { id: '3', title: 'History notes', subject: 'History', done: true },
];

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto w-full p-6 md:p-8 space-y-8">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-3xl text-ink">Hi Alex 👋</h1>
        <div className="flex items-center gap-3 bg-surface border border-border px-4 py-2 rounded-full shadow-sm">
          <FlowRing progress={71} size={32} strokeWidth={4} colorClass="text-streak-amber" />
          <div>
            <span className="font-bold text-ink">5-day streak</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-8">

        {/* Today's Tasks */}
        <section className="bg-surface rounded-xl border border-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl text-ink">Today's Tasks ({mockTasks.length})</h2>
            <Link
              href="/tasks/new"
              className="p-2 text-flow-violet hover:bg-flow-violet/10 rounded-full transition-colors"
              aria-label="Add Task"
            >
              <Plus size={20} />
            </Link>
          </div>

          <ul className="space-y-3">
            {mockTasks.map((task) => (
              <li key={task.id} className="flex items-start gap-3 p-3 hover:bg-paper/50 rounded-lg transition-colors group cursor-pointer">
                <button className="mt-0.5 text-muted hover:text-flow-violet transition-colors">
                  {task.done ? (
                    <CheckCircle2 size={20} className="text-moss" />
                  ) : (
                    <Circle size={20} />
                  )}
                </button>
                <div className="flex-1">
                  <p className={`font-serif text-base ${task.done ? 'line-through text-muted' : 'text-ink'}`}>
                    {task.title}
                  </p>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-paper text-muted rounded">
                  {task.subject}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Stats Summary */}
        <section className="bg-surface rounded-xl border border-border p-6 shadow-sm space-y-6">
          <h2 className="text-xl text-ink">Sessions</h2>

          <div>
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-medium text-muted">Today</span>
              <span className="font-mono text-2xl font-bold text-ink">2</span>
            </div>
            <div className="w-full bg-paper rounded-full h-2">
              <div className="bg-flow-violet h-2 rounded-full w-1/3"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-medium text-muted">This Week</span>
              <span className="font-mono text-2xl font-bold text-ink">9</span>
            </div>
            <div className="w-full bg-paper rounded-full h-2">
              <div className="bg-streak-amber h-2 rounded-full w-2/3"></div>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted text-center">
              Unlock longer historical trends with <span className="font-bold text-flow-violet">Pro</span>.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
