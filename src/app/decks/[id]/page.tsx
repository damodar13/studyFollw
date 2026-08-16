"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { FlowRing } from '@/components/ui/FlowRing';
import { useParams } from 'next/navigation';

const mockCards = [
  { id: '1', front: 'What is mitosis?', back: 'A type of cell division that results in two daughter cells each having the same number and kind of chromosomes as the parent nucleus.' },
  { id: '2', front: 'What is the powerhouse of the cell?', back: 'Mitochondria' },
  { id: '3', front: 'What is osmosis?', back: 'The spontaneous net movement of solvent molecules through a selectively permeable membrane into a region of higher solute concentration.' },
];

export default function DeckReviewPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = mockCards[currentIndex];
  const isComplete = currentIndex >= mockCards.length;

  const progress = isComplete ? 100 : (currentIndex / mockCards.length) * 100;

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
    }, 150);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex(prev => prev - 1);
      }, 150);
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full p-6 md:p-8 flex flex-col h-[calc(100vh-4rem)] md:h-screen">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link
            href="/decks"
            className="p-2 -ml-2 text-muted hover:text-ink hover:bg-paper/50 rounded-full transition-colors"
            aria-label="Back to decks"
          >
            <ArrowLeft size={24} />
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-xl text-ink font-medium">Biology 101</h1>
            {!isComplete && (
              <span className="text-sm text-muted font-mono bg-surface border border-border px-2 py-0.5 rounded">
                {currentIndex + 1}/{mockCards.length}
              </span>
            )}
          </div>
        </div>
        <FlowRing progress={progress} size={24} strokeWidth={3} colorClass="text-moss" />
      </header>

      <div className="flex-1 flex flex-col items-center justify-center relative">
        {isComplete ? (
          <div className="text-center animate-in fade-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-moss/10 text-moss rounded-full flex items-center justify-center mx-auto mb-6">
              <FlowRing progress={100} size={96} strokeWidth={6} colorClass="text-moss" />
            </div>
            <h2 className="text-3xl font-serif text-ink mb-4">You did it!</h2>
            <p className="text-muted mb-8 text-lg">Reviewed {mockCards.length} cards.</p>
            <Link
              href="/decks"
              className="bg-surface border border-border text-ink px-6 py-3 rounded-lg font-medium hover:bg-paper transition-colors shadow-sm"
            >
              Back to Decks
            </Link>
          </div>
        ) : (
          <div className="w-full max-w-2xl">
            {/* The Card */}
            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="w-full h-80 perspective-1000 bg-transparent cursor-pointer group outline-none focus:ring-2 focus:ring-flow-violet/50 rounded-2xl"
              aria-label="Flip card"
            >
              <div
                className={`relative w-full h-full transition-all duration-500 preserve-3d shadow-md rounded-2xl ${isFlipped ? 'rotate-y-180' : ''}`}
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-surface border border-border rounded-2xl p-8 flex flex-col">
                  <div className="text-sm text-muted mb-4 uppercase tracking-wider font-medium">Front</div>
                  <div className="flex-1 flex items-center justify-center text-center">
                    <p className="text-2xl font-serif text-ink">{currentCard.front}</p>
                  </div>
                  <div className="text-sm text-muted text-center mt-4 opacity-50 group-hover:opacity-100 transition-opacity">Tap to flip</div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-paper border border-flow-violet/30 rounded-2xl p-8 flex flex-col">
                  <div className="text-sm text-flow-violet mb-4 uppercase tracking-wider font-medium">Back</div>
                  <div className="flex-1 flex items-center justify-center text-center">
                    <p className="text-xl font-serif text-ink leading-relaxed">{currentCard.back}</p>
                  </div>
                </div>
              </div>
            </button>

            {/* Controls */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-ink bg-surface border border-border hover:bg-paper disabled:opacity-50 disabled:pointer-events-none transition-colors shadow-sm"
              >
                <ChevronLeft size={20} />
                <span>Prev</span>
              </button>

              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-8 py-3 rounded-lg font-medium text-white bg-flow-violet hover:bg-flow-violet/90 transition-colors shadow-sm"
              >
                <span>{currentIndex === mockCards.length - 1 ? 'Finish' : 'Next'}</span>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
