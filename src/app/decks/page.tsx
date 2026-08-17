import React from 'react';
import Link from 'next/link';
import { Plus, Copy } from 'lucide-react';

const mockDecks = [
  { id: '1', name: 'Biology 101', cardCount: 15, subject: 'Biology' },
  { id: '2', name: 'Calc Formulas', cardCount: 8, subject: 'Math' },
  { id: '3', name: 'History Dates', cardCount: 20, subject: 'History' },
];

export default function DecksPage() {
  return (
    <div className="max-w-5xl mx-auto w-full p-6 md:p-8 space-y-8">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl text-ink">Flashcards</h1>
        <button
          className="flex items-center gap-2 bg-flow-violet text-white px-4 py-2 rounded-lg font-medium hover:bg-flow-violet/90 transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Add Deck</span>
        </button>
      </header>

      {mockDecks.length === 0 ? (
        <div className="bg-surface rounded-xl border border-border shadow-sm p-12 text-center">
          <div className="w-16 h-16 bg-paper rounded-full flex items-center justify-center mx-auto mb-4 text-muted">
            <Copy size={32} />
          </div>
          <p className="text-muted mb-4">No decks yet — create your first one</p>
          <button className="text-flow-violet font-medium hover:underline">
            Add a Deck
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {mockDecks.map((deck) => (
            <Link
              key={deck.id}
              href={`/decks/${deck.id}`}
              className="group bg-surface border border-border rounded-xl p-6 hover:border-flow-violet/50 hover:shadow-md transition-all block"
            >
              <div className="flex items-start justify-between mb-8">
                <h2 className="text-xl font-serif text-ink group-hover:text-flow-violet transition-colors">
                  {deck.name}
                </h2>
                <span className="text-xs font-medium px-2 py-1 bg-paper text-muted rounded whitespace-nowrap">
                  {deck.subject}
                </span>
              </div>
              <div className="flex items-center gap-2 text-muted font-mono text-sm">
                <Copy size={16} />
                <span>{deck.cardCount} cards</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
