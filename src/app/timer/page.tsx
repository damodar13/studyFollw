"use client";
import React, { useState, useEffect } from 'react';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';
import { FlowRing } from '@/components/ui/FlowRing';

type TimerState = 'idle' | 'running' | 'paused' | 'complete';

export default function TimerPage() {
  const [taskName, setTaskName] = useState('Calc problem set');
  const [timerState, setTimerState] = useState<TimerState>('running');
  const [timeLeft, setTimeLeft] = useState(24 * 60 + 12); // 24:12 for demo purposes
  const totalTime = 25 * 60; // 25 minutes

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  const handleStart = () => {
    if (!taskName) {
      // In a real app, this would show a prompt or input
      setTaskName('New Session');
    }
    setTimerState('running');
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 min-h-[calc(100vh-4rem)] md:min-h-screen">

      {/* Task Prompt / Current Task */}
      <div className="mb-12 text-center h-12">
        {timerState === 'idle' && !taskName ? (
          <input
            type="text"
            placeholder="What are you working on?"
            className="bg-transparent border-b-2 border-flow-violet/30 focus:border-flow-violet outline-none text-xl text-center pb-2 font-serif placeholder:text-muted/50 transition-colors"
            autoFocus
          />
        ) : (
          <div className="flex flex-col items-center">
            <span className="text-sm text-muted font-medium mb-1">Working on:</span>
            <h2 className="text-2xl font-serif text-ink">{taskName || 'Untitled Session'}</h2>
          </div>
        )}
      </div>

      {/* Timer Display */}
      <div className="relative mb-16 flex items-center justify-center">
        <FlowRing
          progress={progress}
          size={320}
          strokeWidth={8}
          clockwise={false}
          className={timerState === 'paused' ? 'opacity-50 transition-opacity duration-300' : 'opacity-100 transition-opacity duration-300'}
        />
        <div className={`absolute text-center transition-opacity duration-300 ${timerState === 'paused' ? 'opacity-50' : 'opacity-100'}`}>
          <div className="font-mono text-7xl font-medium tracking-tight text-ink">
            {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6">
        {timerState === 'idle' ? (
          <button
            onClick={handleStart}
            className="bg-flow-violet text-white px-8 py-4 rounded-xl font-medium hover:bg-flow-violet/90 transition-all active:scale-95 shadow-sm text-lg"
          >
            Start Session
          </button>
        ) : (
          <>
            <button
              onClick={() => setTimerState(timerState === 'running' ? 'paused' : 'running')}
              className="w-16 h-16 flex items-center justify-center bg-surface border border-border text-ink rounded-full hover:bg-paper transition-all active:scale-95 shadow-sm"
              aria-label={timerState === 'running' ? "Pause" : "Resume"}
            >
              {timerState === 'running' ? <Pause size={28} className="fill-current" /> : <Play size={28} className="fill-current ml-1" />}
            </button>

            <button
              onClick={() => {
                setTimerState('idle');
                setTimeLeft(totalTime);
              }}
              className="w-16 h-16 flex items-center justify-center bg-surface border border-border text-ink rounded-full hover:bg-paper transition-all active:scale-95 shadow-sm"
              aria-label="Reset"
            >
              <RotateCcw size={24} />
            </button>

            <button
              onClick={() => {
                setTimerState('idle');
                setTimeLeft(totalTime);
                setTaskName('');
              }}
              className="px-6 py-3 bg-surface border border-border text-error rounded-xl font-medium hover:bg-error/10 transition-colors shadow-sm"
            >
              End Session
            </button>
          </>
        )}
      </div>

    </div>
  );
}
