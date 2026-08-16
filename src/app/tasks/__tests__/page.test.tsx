import React from 'react';
import { render, screen } from '@testing-library/react';
import TasksPage from '../page';

describe('Tasks Page', () => {
  it('renders title and add button', () => {
    render(<TasksPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Tasks');
    expect(screen.getByText('Add Task')).toBeInTheDocument();
  });

  it('renders mock tasks with correct session counts', () => {
    render(<TasksPage />);
    expect(screen.getByText('Bio reading')).toBeInTheDocument();
    expect(screen.getByText('2 sessions')).toBeInTheDocument();

    expect(screen.getByText('Calc set')).toBeInTheDocument();
    expect(screen.getByText('0 sessions')).toBeInTheDocument();

    expect(screen.getByText('History notes')).toBeInTheDocument();
    expect(screen.getByText('1 session')).toBeInTheDocument();
  });
});
