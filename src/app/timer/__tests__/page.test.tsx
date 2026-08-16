import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TimerPage from '../page';
import { MiniTimerWidget } from '../../../components/MiniTimerWidget';

jest.mock('next/navigation', () => ({
  usePathname: () => '/tasks', // Return something other than /timer for widget
}));

describe('Timer Page', () => {
  it('renders correctly with running state', () => {
    render(<TimerPage />);
    expect(screen.getByText('Working on:')).toBeInTheDocument();
    expect(screen.getByText('Calc problem set')).toBeInTheDocument();
    expect(screen.getByText('24:12')).toBeInTheDocument();
    expect(screen.getByLabelText('Pause')).toBeInTheDocument();
  });

  it('can be paused and resumed', () => {
    render(<TimerPage />);
    const pauseButton = screen.getByLabelText('Pause');

    // Pause
    fireEvent.click(pauseButton);
    expect(screen.getByLabelText('Resume')).toBeInTheDocument();

    // Resume
    const resumeButton = screen.getByLabelText('Resume');
    fireEvent.click(resumeButton);
    expect(screen.getByLabelText('Pause')).toBeInTheDocument();
  });

  it('can be reset', () => {
    render(<TimerPage />);
    const resetButton = screen.getByLabelText('Reset');
    fireEvent.click(resetButton);

    // Returns to idle state, showing "Start Session" button
    expect(screen.getByText('Start Session')).toBeInTheDocument();
  });
});

describe('MiniTimerWidget', () => {
  it('renders correctly outside of timer page', () => {
    render(<MiniTimerWidget />);
    expect(screen.getByText('Calc problem set')).toBeInTheDocument();
    expect(screen.getByText('24:12')).toBeInTheDocument();
  });
});
