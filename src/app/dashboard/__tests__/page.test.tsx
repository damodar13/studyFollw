import React from 'react';
import { render, screen } from '@testing-library/react';
import DashboardPage from '../page';

describe('Dashboard Page', () => {
  it('renders greeting and streak', () => {
    render(<DashboardPage />);
    expect(screen.getByText(/Hi Alex/)).toBeInTheDocument();
    expect(screen.getByText(/5-day streak/)).toBeInTheDocument();
  });

  it('renders mock tasks', () => {
    render(<DashboardPage />);
    expect(screen.getByText('Bio reading')).toBeInTheDocument();
    expect(screen.getByText('Calc problem set')).toBeInTheDocument();
    expect(screen.getByText('History notes')).toBeInTheDocument();
  });

  it('renders stats summary', () => {
    render(<DashboardPage />);
    expect(screen.getByText('Sessions')).toBeInTheDocument();
    // Use getAllByText for 'Today' and 'This Week' if there are multiple, or just check they exist
    expect(screen.getByText('Today')).toBeInTheDocument();
    expect(screen.getByText('This Week')).toBeInTheDocument();
  });
});
