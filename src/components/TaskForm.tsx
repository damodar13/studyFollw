"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

interface TaskFormProps {
  initialData?: {
    title: string;
    subject: string;
    dueDate: string;
  };
  isEdit?: boolean;
}

export function TaskForm({ initialData, isEdit }: TaskFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title || '');
  const [subject, setSubject] = useState(initialData?.subject || 'Biology');
  const [dueDate, setDueDate] = useState(initialData?.dueDate || format(new Date(), 'yyyy-MM-dd'));
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    // Mock save
    router.push('/tasks');
  };

  return (
    <div className="max-w-2xl mx-auto w-full p-6 md:p-8 space-y-8">
      <header className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="p-2 -ml-2 text-muted hover:text-ink hover:bg-paper/50 rounded-full transition-colors"
          aria-label="Back"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-2xl text-ink">{isEdit ? 'Edit Task' : 'New Task'}</h1>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6 bg-surface p-6 rounded-xl border border-border shadow-sm">
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-medium text-ink">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => { setTitle(e.target.value); setError(''); }}
            className={`w-full p-3 bg-paper border ${error ? 'border-error' : 'border-border'} rounded-lg focus:outline-none focus:ring-2 focus:ring-flow-violet/50 font-serif`}
            placeholder="e.g., Read chapter 4"
          />
          {error && <p className="text-sm text-error mt-1">{error}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="subject" className="block text-sm font-medium text-ink">Subject</label>
          <select
            id="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full p-3 bg-paper border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-flow-violet/50"
          >
            <option value="Biology">Biology</option>
            <option value="Math">Math</option>
            <option value="History">History</option>
            <option value="Physics">Physics</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="dueDate" className="block text-sm font-medium text-ink">Due Date</label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full p-3 bg-paper border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-flow-violet/50 font-mono"
          />
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="bg-flow-violet text-white px-6 py-3 rounded-lg font-medium hover:bg-flow-violet/90 transition-colors shadow-sm"
          >
            Save Task
          </button>
        </div>
      </form>
    </div>
  );
}
