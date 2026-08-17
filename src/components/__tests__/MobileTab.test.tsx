import React from 'react';
import { render, screen } from '@testing-library/react';
import { MobileTab } from '../MobileTab';

jest.mock('next/navigation', () => ({
  usePathname: () => '/tasks',
}));

describe('MobileTab', () => {
  it('renders mobile navigation links', () => {
    render(<MobileTab />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Tasks')).toBeInTheDocument();
    expect(screen.getByText('Timer')).toBeInTheDocument();
  });

  it('highlights the active link', () => {
    render(<MobileTab />);
    const activeLink = screen.getByText('Tasks').closest('a');
    expect(activeLink).toHaveClass('text-flow-violet');
  });
});
