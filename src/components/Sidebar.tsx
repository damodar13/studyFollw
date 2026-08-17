"use client";
import React from 'react';
import Link from 'next/link';
import { Home, CheckSquare, Timer, Library, Settings } from 'lucide-react';
import { cn } from './ui/FlowRing';
import { usePathname } from 'next/navigation';

export const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Timer', href: '/timer', icon: Timer },
  { name: 'Flashcards', href: '/decks', icon: Library },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname() || '';

  return (
    <aside className="hidden md:flex flex-col w-60 bg-ink text-paper h-screen sticky top-0">
      <div className="p-6 pb-2">
        <h1 className="text-xl font-bold text-paper font-sans tracking-tight">StudyFlow</h1>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-flow-violet/20 text-flow-violet border border-flow-violet/30"
                  : "text-paper/80 hover:bg-white/10 hover:text-paper"
              )}
            >
              <Icon size={18} className={isActive ? "text-flow-violet" : ""} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
