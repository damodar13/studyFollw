import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import DecksPage from '../page';
import DeckReviewPage from '../[id]/page';

describe('Decks Page', () => {
  it('renders deck list correctly', () => {
    render(<DecksPage />);
    expect(screen.getByText('Biology 101')).toBeInTheDocument();
    expect(screen.getByText('15 cards')).toBeInTheDocument();
  });
});

describe('Deck Review Page', () => {
  it('renders first card', () => {
    render(<DeckReviewPage />);
    expect(screen.getByText('What is mitosis?')).toBeInTheDocument();
  });

  it('flips card on click', () => {
    render(<DeckReviewPage />);
    const cardButton = screen.getByLabelText('Flip card');

    // Initial state, back shouldn't be visible (though it's in the DOM, it's rotated)
    expect(screen.getByText('Front')).toBeInTheDocument();
    expect(screen.getByText('Back')).toBeInTheDocument();

    expect(cardButton.firstChild).not.toHaveClass('rotate-y-180');

    // Click to flip
    act(() => {
      fireEvent.click(cardButton);
    });
    expect(cardButton.firstChild).toHaveClass('rotate-y-180');
  });

  it('navigates to next card', () => {
    jest.useFakeTimers();
    render(<DeckReviewPage />);

    expect(screen.getByText('What is mitosis?')).toBeInTheDocument();

    const nextButton = screen.getByText('Next');

    act(() => {
      fireEvent.click(nextButton);
      jest.runAllTimers();
    });

    expect(screen.getByText('What is the powerhouse of the cell?')).toBeInTheDocument();

    jest.useRealTimers();
  });
});
