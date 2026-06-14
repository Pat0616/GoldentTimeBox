'use client';

import { Crown, Zap, Shield, Flame, Star, Trophy } from 'lucide-react';

interface AchievementBadgeProps {
  sessionsCompleted: number;
}

const TITLES = [
  { level: 0, name: 'Novice', icon: Zap, minSessions: 0 },
  { level: 1, name: 'Cultivator', icon: Flame, minSessions: 10 },
  { level: 2, name: 'Adept', icon: Shield, minSessions: 20 },
  { level: 3, name: 'Expert', icon: Star, minSessions: 30 },
  { level: 4, name: 'Master', icon: Trophy, minSessions: 40 },
  { level: 5, name: 'Sage', icon: Crown, minSessions: 50 },
  { level: 6, name: 'Immortal', icon: Crown, minSessions: 60 },
  { level: 7, name: 'Celestial', icon: Crown, minSessions: 70 },
  { level: 8, name: 'Transcendent', icon: Crown, minSessions: 80 },
  { level: 9, name: 'Eternal', icon: Crown, minSessions: 90 },
  { level: 10, name: 'Supreme Being', icon: Crown, minSessions: 100 },
];

export function AchievementBadge({ sessionsCompleted }: AchievementBadgeProps) {
  // Find current title
  let currentTitle = TITLES[0];
  for (let i = TITLES.length - 1; i >= 0; i--) {
    if (sessionsCompleted >= TITLES[i].minSessions) {
      currentTitle = TITLES[i];
      break;
    }
  }

  const IconComponent = currentTitle.icon;
  const nextTitle =
    currentTitle.level < TITLES.length - 1
      ? TITLES[currentTitle.level + 1]
      : null;
  const sessionsUntilNext = nextTitle
    ? nextTitle.minSessions - sessionsCompleted
    : 0;

  return (
    <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border-2 border-primary rounded-2xl p-6 md:p-8 shadow-lg">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Current Achievement */}
        <div className="flex items-center gap-4 flex-1">
          <div className="bg-primary/25 rounded-full p-4 shadow-md border border-primary/40">
            <IconComponent className="w-10 h-10 md:w-12 md:h-12 text-primary" />
          </div>
          <div>
            <p className="text-xs md:text-sm text-primary/70 font-bold tracking-wider">
              CURRENT REALM
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-primary">
              {currentTitle.name}
            </h2>
            <p className="text-sm text-primary/60 font-medium">
              {sessionsCompleted} sessions completed
            </p>
          </div>
        </div>

        {/* Next Milestone */}
        {nextTitle && (
          <div className="text-center md:text-right">
            <p className="text-xs md:text-sm text-primary/70 font-bold tracking-wider mb-1">
              NEXT REALM
            </p>
            <p className="text-lg md:text-xl font-bold text-primary">
              {nextTitle.name}
            </p>
            <p className="text-xs md:text-sm text-primary/60 mt-1 font-medium">
              {sessionsUntilNext} sessions away
            </p>
          </div>
        )}

        {/* Max Rank */}
        {!nextTitle && (
          <div className="text-center md:text-right">
            <p className="text-xs md:text-sm text-primary font-bold mb-1 tracking-wider">
              ★ SUPREME ★
            </p>
            <p className="text-lg md:text-xl font-bold text-primary">
              Enlightened
            </p>
            <p className="text-xs md:text-sm text-primary/60 mt-1 font-medium">
              You have transcended all realms
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
