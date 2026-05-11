import React from 'react';
import { cn } from '../lib/utils';

export const Card = ({ children, className, title, subtitle }: { children: React.ReactNode; className?: string; title?: string; subtitle?: string }) => (
  <div className={cn("bg-surface border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300", className)}>
    {(title || subtitle) && (
      <div className="mb-4">
        {title && <h3 className="font-bold text-lg text-foreground">{title}</h3>}
        {subtitle && <p className="text-sm text-foreground/50">{subtitle}</p>}
      </div>
    )}
    {children}
  </div>
);

export const Badge = ({ children, variant = 'primary' }: { children: React.ReactNode; variant?: 'primary' | 'secondary' | 'error' | 'success' | 'warning' | 'neutral' }) => {
  const variants = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    secondary: 'bg-secondary/10 text-secondary border-secondary/20',
    error: 'bg-red-500/10 text-red-500 border-red-500/20',
    success: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    neutral: 'bg-foreground/5 text-foreground/50 border-foreground/10',
  };

  return (
    <span className={cn("px-2 py-0.5 rounded-full text-xs font-semibold border", variants[variant])}>
      {children}
    </span>
  );
};

export const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'DELIVERED': return <Badge variant="success">Delivered</Badge>;
    case 'DELAYED': return <Badge variant="error">Delayed</Badge>;
    case 'IN_TRANSIT': return <Badge variant="primary">In Transit</Badge>;
    case 'PICKED_UP': return <Badge variant="secondary">Picked Up</Badge>;
    case 'ASSIGNED': return <Badge variant="warning">Assigned</Badge>;
    case 'PENDING': return <Badge variant="neutral">Pending</Badge>;
    default: return <Badge variant="neutral">{status}</Badge>;
  }
};

export const FormattedTime = ({ date }: { date: string | Date }) => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <span className="opacity-0">--:--</span>;
  return <span>{new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>;
};

export const FormattedDate = ({ date }: { date: string | Date }) => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <span className="opacity-0">--/--/----</span>;
  return <span>{new Date(date).toLocaleDateString()}</span>;
};

export const FormattedDateTime = ({ date }: { date: string | Date }) => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <span className="opacity-0">--/--/---- --:--</span>;
  return <span>{new Date(date).toLocaleString()}</span>;
};
