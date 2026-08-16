import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { UpgradeModal } from '../UpgradeModal';

describe('UpgradeModal', () => {
  it('does not render when isOpen is false', () => {
    render(<UpgradeModal isOpen={false} onClose={jest.fn()} limitType="deck" />);
    expect(screen.queryByText('Unlock StudyFlow Pro')).not.toBeInTheDocument();
  });

  it('renders correctly when limitType is deck', () => {
    render(<UpgradeModal isOpen={true} onClose={jest.fn()} limitType="deck" />);
    expect(screen.getByText('Unlock StudyFlow Pro')).toBeInTheDocument();
    expect(screen.getByText("You've reached the free limit of 3 decks.")).toBeInTheDocument();
  });

  it('renders correctly when limitType is task', () => {
    render(<UpgradeModal isOpen={true} onClose={jest.fn()} limitType="task" />);
    expect(screen.getByText("You've reached the free limit of active tasks.")).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = jest.fn();
    render(<UpgradeModal isOpen={true} onClose={handleClose} limitType="deck" />);

    const closeBtn = screen.getByLabelText('Close');
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalled();
  });

  it('changes button text on upgrade click', () => {
    jest.useFakeTimers();
    render(<UpgradeModal isOpen={true} onClose={jest.fn()} limitType="deck" />);

    const upgradeBtn = screen.getByText(/Upgrade to Pro/);

    act(() => {
      fireEvent.click(upgradeBtn);
    });

    expect(screen.getByText('Connecting to Stripe...')).toBeInTheDocument();

    act(() => {
      jest.runAllTimers();
    });

    jest.useRealTimers();
  });
});
