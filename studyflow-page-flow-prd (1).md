# StudyFlow — Page Flow & UX Specification

## 1. Project Overview

StudyFlow replaces three disconnected tools — a to-do app, a Pomodoro timer, and a flashcard app — with a single, unified workspace for students. The core insight is that planning, focused work, and retention practice are three phases of the same loop, and switching apps between them breaks flow and hides whether study time is actually translating into learning. StudyFlow closes that loop: a student adds a task, starts a focused session against it (with tasks auto-created inline if they didn't plan ahead), reviews flashcards tied to the same subject, and sees the whole picture — tasks, sessions, streaks — on one dashboard.

Target users are individual students (high school through university) who want a lightweight, low-friction daily study ritual, not a heavyweight LMS or project manager. The primary goal is habit formation: showing up daily, doing focused work, and reinforcing it with review. The business objective is converting engaged free users into Pro subscribers once they hit natural usage ceilings (deck/task limits), with Pro unlocking unlimited decks/tasks, deeper stats, and themes. Success is measured by daily active usage, streak retention, and free-to-Pro conversion at the point of friction.

## 2. User Types and Permissions

**Free-tier student:** Default state after signup. Can create tasks and decks up to a capped limit (e.g., a handful of active tasks, a small number of decks), run unlimited Pomodoro sessions, and see basic dashboard stats (today's tasks, sessions today/this week, current streak). No visible "locked" UI — the free experience is clean and complete-feeling on its own.

**Pro-tier student:** Unlocked via Stripe checkout. Removes task/deck caps entirely, reveals deeper stats (e.g., time-per-subject breakdowns, longer historical trends), and unlocks additional visual themes. Subscription status syncs from Stripe via webhook into Supabase and gates feature access server-side, not just visually.

There is no admin, teacher, or shared-workspace role in this MVP — every account is a single, private student workspace. Authentication is handled via Supabase (email + Google), and authorization is a simple binary flag (`is_pro`) checked wherever a limit or advanced feature applies. The upgrade path is entirely contextual: users only encounter the Pro conversation when a limit is actually hit, via a modal — never as persistent nagging elsewhere in the UI.

## 3. Navigation and Information Architecture

Primary navigation is a **persistent sidebar on desktop** and a **bottom tab bar on mobile**, with five destinations: Dashboard, Tasks, Timer, Flashcards, and Settings. Each is always one tap away regardless of where the student currently is — critical because a student's actual behavior bounces between these sections constantly within a single study session (check dashboard → start timer → review a deck → back to tasks).

Because a Pomodoro session must be able to run in the background while a student navigates elsewhere (e.g., checking a flashcard deck mid-session), a **persistent mini-timer widget** lives outside the sidebar/tab-bar — a small fixed bar (bottom-of-screen on desktop, above the tab bar on mobile) showing elapsed time and the linked task name whenever a session is active. Tapping it returns to the full Timer page.

Route structure is flat and shallow:
- `/dashboard`
- `/tasks`, `/tasks/new`, `/tasks/:id/edit`
- `/timer` (session state persists via the mini-widget across routes)
- `/decks`, `/decks/:id`, `/decks/:id/cards/new`, `/decks/:id/cards/:cardId/edit`
- `/settings`, `/settings/billing`

No breadcrumbs are needed given the shallow hierarchy — a simple back arrow on sub-pages (task edit, card edit) suffices. No global search is in MVP scope; task/deck lists are small enough (moderate mock data: 10-15 items) to scan directly. Mobile navigation collapses sidebar labels to icon-only tabs but preserves all five destinations — no items are hidden behind a "more" menu.

## 4. Core User Flows

**Flow: Onboarding & First Task**
Entry Point: Landing page → Sign up
Prerequisites: None
Steps:
1. User signs up (email or Google via Supabase) → account created, redirected to Dashboard
2. Dashboard shows empty state ("No tasks yet") → user taps CTA
3. User fills Add Task page (title, subject/tag, due date) → task saved, redirected to Tasks list
Success State: Task appears in list, Dashboard "today's tasks" count updates
Error Scenarios: Auth failure (invalid credentials, Google OAuth denial) shows inline error, no redirect
Alternative Paths: User skips task creation and goes straight to Timer (see next flow)

**Flow: Start a Focus Session (Timer-First)**
Entry Point: Timer page or mini-widget
Prerequisites: None — task not required upfront
Steps:
1. User taps "Start Session" on Timer page → prompted "What are you working on?"
2. User types a task name → system checks for a matching existing task (fuzzy match by title); if none exists, a lightweight task is auto-created in the background
3. Pomodoro countdown begins (default 25 min) → mini-timer widget appears, session persists across navigation
4. Timer completes (or user manually ends session) → session logs against the linked task
Success State: Session count increments on the task, Dashboard streak/session stats update
Error Scenarios: User closes the app mid-session — session is saved as partial/incomplete, not counted toward streak
Alternative Paths: User picks an existing task from a list instead of typing a new name; user pauses/resumes rather than completing in one go

**Flow: Review a Flashcard Deck**
Entry Point: Flashcards page → tap a deck card
Prerequisites: Deck must contain at least one card
Steps:
1. User opens a deck from the grid → sees first card, front side showing
2. User taps/clicks to flip → back side (answer) revealed
3. User taps "Next" → advances through deck sequentially, "last reviewed" timestamp updates per card
Success State: User reaches end of deck, sees a simple completion summary ("Reviewed 12 cards")
Error Scenarios: Empty deck shows empty state with "Add your first card" CTA instead of the review UI
Alternative Paths: User exits mid-review at any point; progress isn't saved beyond per-card "last reviewed" timestamps (no spaced-repetition scheduling in MVP)

**Flow: Hit a Free-Tier Limit → Upgrade**
Entry Point: Any action that would exceed a cap (e.g., creating a 4th deck)
Prerequisites: User is on free tier and at their limit
Steps:
1. User taps "Add Deck" while at the cap → action is blocked, upgrade modal appears explaining the limit and Pro benefits
2. User taps "Upgrade to Pro" → redirected to Stripe checkout
3. Stripe webhook fires on successful payment → Supabase `is_pro` flag updates
Success State: Modal closes, user returns to the page they were on, cap is lifted immediately
Error Scenarios: Payment fails — Stripe checkout shows its own error, user returns to StudyFlow still on free tier
Alternative Paths: User dismisses the modal without upgrading and continues on free tier unaffected

**Flow: Daily Check-in via Dashboard**
Entry Point: App open / Dashboard as landing page after login
Prerequisites: None
Steps:
1. Dashboard loads → shows today's tasks (list), sessions completed today/this week, current streak
2. User taps a task from the dashboard list → jumps directly into starting a session for it
Success State: User has full context on their day in one glance before choosing what to do next
Error Scenarios: N/A (read-only summary view)
Alternative Paths: User navigates directly to Tasks/Timer/Flashcards from the sidebar instead of acting from the dashboard

## 5. Detailed Page Specifications

**Page: Dashboard**
Route: `/dashboard`
Purpose: Daily home base — snapshot of what's due and how studying is going
User Access: All authenticated users

Layout Structure:
- Header: Greeting + current date, streak badge
- Main Content: Two-column on desktop (today's tasks list left, stats summary right); stacked on mobile
- Sidebar: Global nav (see Section 3)

ASCII Wireframe:
```
[Sidebar] | Hi Alex 👋            🔥 5-day streak
          | ---------------------------------
          | Today's Tasks (3)   | Sessions: 2 today / 9 this wk
          | ☐ Bio reading  Math | [progress bar]
          | ☐ Calc problem set  | Weekly chart (Pro: extended)
          | ☑ History notes     |
```

Primary Data Displayed: Today's tasks (title, subject, checkbox), sessions completed (today/week counts), current streak (day count)

User Actions: Tap task → starts a session for it; "Add Task" quick button → `/tasks/new`; tap stats card → no drill-down in MVP (Pro reveals extended charts inline, not a separate page)

Interactions: Checkbox click marks task complete inline without leaving Dashboard; streak badge has a subtle animation on increment

State Variations: Loading = skeleton rows; Empty = "No tasks yet — add your first one" with CTA; Error = inline retry banner; Success = standard populated view

Filtering/Sorting: N/A — dashboard shows only today's tasks, no filters

Mobile Considerations: Single column, stats collapse below tasks; streak badge moves into the header bar

Edge Cases: All tasks complete for the day → congratulatory empty-style message instead of an empty list; first-day user with zero streak shows "Start your streak today" instead of a "0-day" badge

---

**Page: Tasks**
Route: `/tasks`
Purpose: Full task list and management
User Access: All authenticated users

Layout Structure:
- Header: "Tasks" title + "Add Task" button
- Main Content: Sorted list (by due date), each row = checkbox, title, subject tag, due date, linked session count
- Sidebar: Global nav

ASCII Wireframe:
```
[Sidebar] | Tasks                          [+ Add Task]
          | -----------------------------------------
          | ☐ Bio reading    Biology   Due Fri   (2 sessions)
          | ☐ Calc set       Math      Due Mon   (0 sessions)
          | ☑ History notes  History   Done      (1 session)
```

Primary Data Displayed: Title, subject/tag, due date, status, linked session count

User Actions: Checkbox toggles complete/incomplete; row tap → `/tasks/:id/edit`; "Add Task" → `/tasks/new`; swipe-to-delete on mobile, delete icon on desktop hover

Interactions: Completed tasks visually de-emphasized (strikethrough/muted) but remain in list, not hidden

State Variations: Loading = skeleton list; Empty = "No tasks yet" + CTA; Error = retry banner; Success = populated list

Filtering/Sorting: Sort by due date (default) or subject; simple filter toggle for "Show completed"

Mobile Considerations: Swipe gestures for complete/delete; due date abbreviated

Edge Cases: Overdue tasks shown with a red due-date indicator; task with 0 sessions vs. many sessions both display cleanly

---

**Page: Add/Edit Task**
Route: `/tasks/new`, `/tasks/:id/edit`
Purpose: Create or modify a task
User Access: All authenticated users

Layout Structure: Header with back arrow + page title, single-column form, save button

ASCII Wireframe:
```
[< Back]  New Task
Title:    [__________]
Subject:  [dropdown]
Due Date: [date picker]
          [Save Task]
```

Primary Data Displayed: Form fields only (title, subject/tag, due date)

User Actions: Save → returns to Tasks list; Cancel/back → discards unsaved changes

Interactions: Inline validation (title required); date picker native component

State Variations: Loading = disabled save button while submitting; Error = inline field errors; Success = redirect + toast confirmation

Mobile Considerations: Full-screen form, native date picker

Edge Cases: Editing a task that already has linked sessions — session count is read-only context shown but not editable

---

**Page: Timer**
Route: `/timer`
Purpose: Run a focused Pomodoro session
User Access: All authenticated users

Layout Structure: Centered large countdown display, task label above it, controls below

ASCII Wireframe:
```
        Working on: Calc problem set
             24:12
       [Pause] [Reset] [End Session]
```

Primary Data Displayed: Linked task name (or prompt if none yet), countdown time, session state (running/paused)

User Actions: Start (prompts for task if none active), Pause/Resume, Reset, End Session (logs completion)

Interactions: Starting with no task selected triggers the inline "what are you working on?" prompt with autocomplete against existing tasks

State Variations: Idle (no session) = start prompt; Running = countdown + mini-widget mirrors state; Paused = dimmed countdown; Complete = brief success animation + return to idle

Mobile Considerations: Same layout, larger touch targets for controls

Edge Cases: Backgrounding the browser tab mid-session doesn't reset the timer (time-based, not tick-based)

---

**Page: Flashcards (Deck List)**
Route: `/decks`
Purpose: Browse and manage flashcard decks
User Access: All authenticated users

Layout Structure: Card grid, each card = deck name, card count, subject tag

ASCII Wireframe:
```
[+ Add Deck]
[Biology 101]  [Calc Formulas]  [History Dates]
  15 cards       8 cards          20 cards
```

Primary Data Displayed: Deck name, card count, subject/tag

User Actions: Tap deck → `/decks/:id`; "Add Deck" → creates deck (blocked by modal if at free-tier cap)

State Variations: Empty = "No decks yet" + CTA; Loading = skeleton grid

Mobile Considerations: Grid collapses to 2 columns

Edge Cases: Hitting deck cap on free tier triggers the upgrade modal instead of navigating anywhere

---

**Page: Deck Detail / Review**
Route: `/decks/:id`
Purpose: Flip-and-review cards within a deck
User Access: All authenticated users

Layout Structure: Single large flippable card, progress indicator, next/prev controls

ASCII Wireframe:
```
Biology 101 (4/15)
[  Front: "What is mitosis?"  ]
        [Tap to flip]
      [< Prev]  [Next >]
```

Primary Data Displayed: Front/back text, deck name, progress (x of y), last reviewed timestamp

User Actions: Tap to flip, Next/Prev to navigate, "Add Card" → `/decks/:id/cards/new`

State Variations: Empty deck = "No cards yet" + CTA; Complete = end-of-deck summary

Mobile Considerations: Full-width card, swipe left/right for next/prev

Edge Cases: Single-card deck disables Next/Prev appropriately

## 6. Mock Data Strategy

Moderate density for a realistic, demo-ready prototype: **~12 tasks** across 4 subjects (mix of pending, completed, and 1-2 overdue for edge-case testing), **3 decks** with 10-15 cards each (Biology, Calculus, History), and **~2 weeks of session history** to produce a believable streak and weekly stats. Mock service functions (`getTasks`, `getDecks`, `getSessions`, `getDashboardStats`) simulate the eventual Supabase queries. Relationships: sessions link to tasks by ID; tasks and decks share subject tags loosely (not hard-linked) so the dashboard's subject grouping stays simple. Data can be hardcoded as realistic fixtures rather than faker.js-generated, since specific believable content (real-sounding task titles, actual flashcard Q&A) matters more than volume at this stage.

## 7. Interaction Patterns and Micro-interactions

Add/Edit for both Tasks and Cards uses dedicated pages, not modals, for room to grow. The only modal in the MVP is the upgrade prompt, which appears only at the moment a limit is hit. Task completion is inline (checkbox, no confirmation needed). Session completion shows a brief toast/animation. No drag-and-drop or real-time multi-device sync in MVP. Deleting a task or deck shows a lightweight confirm (not a full modal) — a simple "Undo" toast is preferable to a blocking dialog.

## 8. Edge Cases and Error Handling

Loading states use skeleton screens consistently across Dashboard, Tasks, and Decks rather than spinners. Empty states are minimal text + inline CTA everywhere (Tasks, Decks, Dashboard) per the simple/consistent pattern chosen. Form validation is inline and immediate (required fields flagged on blur, not just on submit). Network failures show a retry banner rather than a full-page error. Permission-denied scenarios are rare in this single-user-workspace model but apply to the Stripe billing flow (failed payment returns user to free tier with a clear message, no partial-Pro state).

## 9. Performance and UX Considerations

Given moderate data volumes (10-15 items per list), simple pagination (not infinite scroll) is sufficient for Tasks and Decks. The mini-timer widget requires no polling — it's driven by local session state. Optimistic UI updates apply to task completion toggles (instant checkbox feedback, sync to Supabase in background).

## 10. Implementation Checklist

```
### Dashboard
- [ ] Build page layout (two-column desktop / stacked mobile)
- [ ] Implement today's tasks + stats widgets
- [ ] Handle loading/empty/error states
- [ ] Add mobile responsiveness

### Tasks (List + Add/Edit)
- [ ] Build list layout with sort/filter
- [ ] Build Add/Edit dedicated pages
- [ ] Handle loading/empty/error states
- [ ] Add mobile responsiveness

### Timer
- [ ] Build countdown UI + controls
- [ ] Implement task-prompt-on-start with auto-create
- [ ] Build persistent mini-timer widget
- [ ] Add mobile responsiveness

### Flashcards (Deck List + Detail)
- [ ] Build deck grid layout
- [ ] Build flip-and-review detail page
- [ ] Build Add Card dedicated page
- [ ] Handle loading/empty/error states
- [ ] Add mobile responsiveness

### Upgrade Flow
- [ ] Build limit-triggered modal
- [ ] Integrate Stripe checkout redirect
- [ ] Sync webhook status to Supabase
```
