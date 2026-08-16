"use client";
import React, { useState } from 'react';
import { X, CheckCircle2, Zap } from 'lucide-react';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  limitType: 'deck' | 'task';
}

export function UpgradeModal({ isOpen, onClose, limitType }: UpgradeModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleUpgrade = () => {
    setIsProcessing(true);
    // Mock stripe redirect
    setTimeout(() => {
      setIsProcessing(false);
      onClose();
    }, 1500);
  };

  const limitText = limitType === 'deck'
    ? "You've reached the free limit of 3 decks."
    : "You've reached the free limit of active tasks.";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        data-testid="modal-backdrop"
      />
      <div className="relative w-full max-w-md bg-surface border border-border shadow-2xl rounded-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-muted hover:text-ink hover:bg-paper rounded-full transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <div className="w-12 h-12 bg-streak-amber/10 text-streak-amber rounded-full flex items-center justify-center mb-6">
            <Zap size={24} />
          </div>

          <h2 className="text-2xl font-serif text-ink mb-2">Unlock StudyFlow Pro</h2>
          <p className="text-muted mb-8">{limitText}</p>

          <ul className="space-y-4 mb-8">
            {[
              'Unlimited flashcard decks',
              'Unlimited active tasks',
              'Deep time-per-subject stats',
              'Custom focus themes'
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 size={20} className="text-flow-violet" />
                <span className="text-ink font-medium">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={handleUpgrade}
            disabled={isProcessing}
            className="w-full bg-flow-violet text-white py-4 rounded-xl font-medium hover:bg-flow-violet/90 transition-all active:scale-95 shadow-sm disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2 text-lg"
          >
            {isProcessing ? 'Connecting to Stripe...' : 'Upgrade to Pro — $4.99/mo'}
          </button>

          <p className="text-center text-sm text-muted mt-4">
            Cancel anytime. No questions asked.
          </p>
        </div>
      </div>
    </div>
  );
}
