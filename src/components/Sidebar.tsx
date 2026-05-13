import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Truck, 
  Users, 
  ShieldAlert, 
  BarChart3, 
  Activity,
  MessageSquare,
  Settings,
  Package
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ThemeToggle } from './ThemeToggle';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Shipments', href: '/shipments', icon: Package },
  { name: 'Drivers', href: '/drivers', icon: Users },
  { name: 'Fleet', href: '/fleet', icon: Truck },
  { name: 'Tasks & Alerts', href: '/tasks', icon: ShieldAlert },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
];

export const Sidebar = () => {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <aside className="w-64 border-r border-border bg-surface h-screen sticky top-0 hidden lg:flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Activity className="text-white w-5 h-5" />
          </div>
          <h1 className="font-bold text-xl tracking-tight">Ops-TAM</h1>
        </div>
        <ThemeToggle />
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "hover:bg-primary/10 text-foreground/70 hover:text-primary"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "group-hover:text-primary")} />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        <button 
          onClick={() => (window as any).toggleWhatsApp?.()}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 transition-all group"
        >
          <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="font-bold text-sm">WhatsApp Demo</span>
        </button>
        <button className="flex items-center gap-3 px-3 py-2 w-full rounded-lg hover:bg-surface-accent text-foreground/70 transition-colors">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
};
