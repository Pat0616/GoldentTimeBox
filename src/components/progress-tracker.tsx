'use client';

import { Crown, Zap, Shield, Flame, Star, Trophy } from 'lucide-react';

interface ProgressTrackerProps {
  sessionsCompleted: number;
}

const MILESTONES = [
  { sessions: 10, name: 'Cultivator', icon: Flame },
  { sessions: 20, name: 'Adept', icon: Shield },
  { sessions: 30, name: 'Expert', icon: Star },
  { sessions: 40, name: 'Master', icon: Trophy },
  { sessions: 50, name: 'Sage', icon: Crown },
  { sessions: 60, name: 'Immortal', icon: Crown },
  { sessions: 70, name: 'Celestial', icon: Crown },
  { sessions: 80, name: 'Transcendent', icon: Crown },
  { sessions: 90, name: 'Eternal', icon: Crown },
  { sessions: 100, name: 'Supreme Being', icon: Crown },
];

export function ProgressTracker({ sessionsCompleted }: ProgressTrackerProps) {
  const totalHours = sessionsCompleted * 8;
  const completedMilestones = MILESTONES.filter(
    (m) => sessionsCompleted >= m.sessions
  ).length;

  return (
    <div className="bg-card rounded-2xl shadow-xl border-2 border-primary p-6 md:p-8">
      <div className="mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          Your Cultivation Path
        </h3>

        {/* Overall Progress */}
        <div className="bg-primary/10 rounded-xl p-5 mb-6 border border-primary/30">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-foreground">
              Total Hours Cultivated
            </span>
            <span className="text-sm font-bold text-foreground">{totalHours} / 800 hours</span>
          </div>
          <div className="w-full bg-primary/15 rounded-full h-4 overflow-hidden border border-primary/20">
            <div
              className="bg-gradient-to-r from-primary to-primary/70 h-full transition-all duration-300 rounded-full shadow-md"
              style={{ width: `${Math.min((totalHours / 800) * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-foreground/70 mt-2 font-medium">
            {((totalHours / 800) * 100).toFixed(1)}% of maximum realm ascension
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-primary/15 rounded-xl p-4 text-center border-2 border-primary/30 shadow-sm">
            <p className="text-2xl md:text-3xl font-bold text-foreground">
              {sessionsCompleted}
            </p>
            <p className="text-xs text-foreground/70 mt-1 font-semibold">Sessions</p>
          </div>
          <div className="bg-primary/15 rounded-xl p-4 text-center border-2 border-primary/30 shadow-sm">
            <p className="text-2xl md:text-3xl font-bold text-foreground">
              {completedMilestones}
            </p>
            <p className="text-xs text-foreground/70 mt-1 font-semibold">Realms Unlocked</p>
          </div>
          <div className="bg-primary/15 rounded-xl p-4 text-center border-2 border-primary/30 shadow-sm">
            <p className="text-2xl md:text-3xl font-bold text-foreground">
              {totalHours}h
            </p>
            <p className="text-xs text-foreground/70 mt-1 font-semibold">Total Hours</p>
          </div>
        </div>
      </div>

      {/* Milestone Progress */}
      <div>
        <h4 className="text-sm font-bold text-foreground mb-4 uppercase tracking-widest">
          Realm Milestones
        </h4>
        <div className="space-y-2">
          {MILESTONES.map((milestone, index) => {
            const isCompleted = sessionsCompleted >= milestone.sessions;
            const IconComponent = milestone.icon;

            return (
              <div
                key={index}
                className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${
                  isCompleted
                    ? 'bg-primary/15 border-primary/40 shadow-sm'
                    : 'bg-muted/60 border-primary/15'
                }`}
              >
                <div
                  className={`flex-shrink-0 rounded-full p-2 ${
                    isCompleted
                      ? 'bg-primary/30 border border-primary/40'
                      : 'bg-primary/10 border border-primary/20'
                  }`}
                >
                  <IconComponent
                    className={`w-4 h-4 ${
                      isCompleted
                        ? 'text-primary'
                        : 'text-primary/40'
                    }`}
                  />
                </div>

                <div className="flex-1">
                  <p
                    className={`text-sm font-semibold ${
                      isCompleted
                        ? 'text-foreground'
                        : 'text-foreground/60'
                    }`}
                  >
                    {milestone.name}
                  </p>
                  <p className={`text-xs ${isCompleted ? 'text-foreground/70' : 'text-foreground/50'}`}>
                    {milestone.sessions} sessions
                  </p>
                </div>

                <div className="text-right">
                  {isCompleted ? (
                    <span className="text-xs font-bold text-primary">
                      ✓ Unlocked
                    </span>
                  ) : (
                    <span className="text-xs text-foreground/50 font-medium">
                      {milestone.sessions - sessionsCompleted} left
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Motivational Message */}
      <div className="mt-8 p-5 bg-gradient-to-r from-primary/20 via-primary/15 to-transparent rounded-xl border-2 border-primary/40 shadow-sm">
        <p className="text-sm text-foreground font-medium text-center italic">
          {sessionsCompleted === 0
            ? "Begin your journey. Every session is a step towards enlightenment."
            : sessionsCompleted < 50
            ? `${100 - sessionsCompleted * 8}% of your ultimate goal remains. Keep cultivating.`
            : sessionsCompleted < 100
            ? "You are on the threshold of transcendence. Push forward!"
            : "You have achieved supreme enlightenment. Your cultivation is complete."}
        </p>
      </div>
    </div>
  );
}
