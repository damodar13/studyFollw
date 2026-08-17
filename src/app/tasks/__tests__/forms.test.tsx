import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskForm } from '../../../components/TaskForm';

// Mock useRouter
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
  }),
}));

describe('Task Forms', () => {
  it('renders correctly for new task', () => {
    render(<TaskForm />);
    expect(screen.getByText('New Task')).toBeInTheDocument();
    expect(screen.getByLabelText('Title')).toBeInTheDocument();
  });

  it('renders correctly for edit task', () => {
    render(
      <TaskForm
        initialData={{ title: 'Existing Task', subject: 'Math', dueDate: '2023-12-01' }}
        isEdit
      />
    );
    expect(screen.getByText('Edit Task')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Existing Task')).toBeInTheDocument();
  });

  it('shows error when submitting without a title', () => {
    render(<TaskForm />);
    const submitButton = screen.getByText('Save Task');
    fireEvent.click(submitButton);
    expect(screen.getByText('Title is required')).toBeInTheDocument();
  });
});
