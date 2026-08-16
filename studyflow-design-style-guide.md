# StudyFlow — UI Design Style Guide

This is the single source of truth for colors, typography, spacing, and component styling. The page-flow PRD defines *what* each page contains and *how* users move through it; this doc defines *what it looks like*.

---

## Design Thesis

StudyFlow's three core moments — a streak, a countdown, and a deck's review progress — are all, structurally, the same thing: a loop filling up. The **Flow Ring** is the signature device that makes that visible: one consistent arc/ring motif reused across the streak badge, the Pomodoro timer, and deck progress indicators. It's not decoration — it's the same idea (progress around a loop) surfacing in the three places where StudyFlow's core task→timer→flashcard cycle actually happens, so the product's structure is legible at a glance.

Everything else in the interface stays quiet and disciplined around that one recurring shape.

---

## Color

| Token | Hex | Use |
|---|---|---|
| **Paper** | `#EEF0EA` | App background — cool sage-grey, not stark white; easy on the eyes for long study sessions |
| **Surface** | `#FAFAF6` | Cards, sidebar panels, modals — sits just above Paper |
| **Ink** | `#202A22` | Primary text — deep warm charcoal-green, not pure black |
| **Flow Violet** | `#5B4E8F` | Primary accent — timer ring, primary buttons, active nav state, links |
| **Streak Amber** | `#E4993C` | Secondary accent — streak badge, "due soon" indicators, warm emphasis |
| **Moss** | `#4F7A5B` | Success/complete — completed tasks, "reviewed" states, positive confirmations |
| **Border** | `#DBDED2` | Dividers, input borders, card outlines |
| **Muted Text** | `#5C6459` | Secondary text — timestamps, helper copy, placeholder text |

Errors use a desaturated brick red (`#B5493D`) — warm enough to sit in this palette rather than a generic system red.

Avoid pure white and pure black anywhere in the UI — everything sits within this warm-neutral range so the app reads as calm rather than clinical.

---

## Typography

Three roles, each doing a specific job rather than one face stretched across everything:

- **Display / Headers — Instrument Sans (or General Sans).** Clean geometric sans with slightly rounded terminals. Used for page titles, the dashboard greeting, section labels, and the streak number. Bold weight (600–700) at display sizes, never italic.
- **Body / Reading — Source Serif 4 (or Lora).** A warm literary serif for content students actually *read*: task titles, flashcard fronts/backs, deck names. This is deliberate — flashcards and task lists are reading-heavy, and a serif gives them a "notebook" feel that a pure UI sans wouldn't.
- **Utility / Data — IBM Plex Mono (or JetBrains Mono).** Monospace with tabular figures for anything numeric that changes in place: the timer countdown, session counts, streak day-counts, dates. Tabular figures keep the countdown from jittering as digits change width.

**Type scale** (desktop):
- Display: 32px / 700
- H1 (page title): 24px / 600
- H2 (section): 18px / 600
- Body: 16px / 400, line-height 1.6 (serif needs more breathing room than sans)
- Small / caption: 13px / 400, Muted Text color
- Timer digits: 56px / 500, mono, tabular-nums

---

## The Flow Ring (Signature Component)

One SVG arc component, three contexts:

1. **Streak badge (Dashboard header):** Small ring (~40px), Streak Amber stroke, fills clockwise as a proportion of a 7-day week. Center shows the day-count in mono.
2. **Timer (Timer page + mini-widget):** Large ring (~240px on the Timer page, ~24px in the mini-widget), Flow Violet stroke, drains counter-clockwise as the Pomodoro session counts down. Center shows the countdown in mono.
3. **Deck progress (Deck detail header):** Thin inline ring (~20px) next to the deck name, Moss stroke, fills as the student progresses through cards.

Same stroke-linecap (rounded), same animation easing, same underlying arc math — only size, color, and fill-direction change per context. This consistency is what makes the three views feel like one system rather than three separate widgets.

---

## Layout & Spacing

- **Sidebar:** Fixed width 240px (desktop), Ink-colored background (`#202A22`) with Paper-colored text/icons — the one place we invert the palette, which also makes the sidebar read as a stable anchor against the lighter content area.
- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48px. Cards use 16–24px internal padding; sections stack with 32–48px between them.
- **Corner radius:** 10px on cards and buttons, 6px on inputs/tags, full-round (999px) on the Flow Ring components and pill badges. Deliberately moderate — not sharp newspaper corners, not overly soft/bubbly.
- **Elevation:** Flat by default (Border color does the separating, not shadows). A single soft shadow (`0 2px 8px rgba(32,42,34,0.08)`) appears only on the upgrade modal and the mini-timer widget, to signal "floating above the page."

---

## Motion

- **Flow Ring animations:** Smooth, continuous — the streak ring fills with an eased transition on load, the timer ring drains in real time (not stepped), the deck ring animates on each card advance. This is the one place motion is expressive.
- **Everything else is quiet:** page transitions are a simple 150ms fade, checkboxes and buttons get a subtle 100ms scale/opacity on press, no scroll-triggered reveals or decorative micro-animations elsewhere. Respect `prefers-reduced-motion` — Flow Ring animations become instant fills instead of animated draws.

---

## Voice in the UI

- Buttons name the action, not the mechanism: **"Save Task,"** not "Submit." **"Start Session,"** not "Begin."
- A word stays consistent through its whole flow — if a button says "Upgrade to Pro," the confirmation says "You're on Pro now," not "Subscription activated."
- Empty states are an invitation, not an apology: **"No tasks yet — add your first one,"** not "You have no tasks."
- Errors state what happened and what to do next, plainly: **"Couldn't save — check your connection and try again,"** not "An error occurred."
