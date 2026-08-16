import React from 'react';
import { render, screen } from '@testing-library/react';
import { FlowRing } from '../FlowRing';

describe('FlowRing', () => {
  it('renders correctly', () => {
    render(<FlowRing progress={50} />);
    const svg = screen.getByTestId('flow-ring');
    expect(svg).toBeInTheDocument();
  });

  it('applies the correct color class', () => {
    render(<FlowRing progress={50} colorClass="text-streak-amber" />);
    // FlowRing has two circles. The second one should have the color class.
    const circles = document.querySelectorAll('circle');
    expect(circles[1]).toHaveClass('text-streak-amber');
  });

  it('calculates the correct strokeDashoffset based on progress', () => {
    render(<FlowRing progress={0} size={100} strokeWidth={10} />);
    const circles = document.querySelectorAll('circle');
    const radius = (100 - 10) / 2;
    const circumference = radius * 2 * Math.PI;

    // At 0% progress, offset should be equal to circumference
    expect(circles[1].getAttribute('stroke-dashoffset')).toBe(circumference.toString());
  });

  it('handles out of bounds progress correctly', () => {
    render(<FlowRing progress={150} size={100} strokeWidth={10} />);
    const circles = document.querySelectorAll('circle');
    // At >100% progress, it should cap at 100%, offset should be 0
    expect(circles[1].getAttribute('stroke-dashoffset')).toBe("0");
  });
});
