import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { cn } from '../lib/utils';

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="p-2 w-10 h-10" />;

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        "p-2 rounded-lg transition-all duration-300 flex items-center justify-center hover:bg-foreground/5 group",
        isDark ? "text-secondary" : "text-primary"
      )}
      aria-label="Toggle Theme"
    >
      {isDark ? (
        <Sun className="w-5 h-5 group-hover:rotate-45 transition-transform" />
      ) : (
        <Moon className="w-5 h-5 group-hover:-rotate-12 transition-transform" />
      )}
    </button>
  );
};
