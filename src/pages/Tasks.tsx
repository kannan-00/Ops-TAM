import { useOps } from '../context/OpsContext';
import { Card, Badge, FormattedTime, FormattedDate } from '../components/ui-shared';
import { 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle,
  Plus,
  MessageSquare
} from 'lucide-react';

export default function TasksPage() {
  const { tasks, alerts, resolveAlert } = useOps();

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Tasks & Alerts</h2>
          <p className="text-foreground/50">Escalation management and operational tasks</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl font-bold hover:scale-105 transition-all shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4" /> New Task
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Alerts */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-secondary" />
            System Alerts
          </h3>
          <div className="space-y-3">
            {alerts.filter(a => !a.resolved).map((alert) => (
              <Card key={alert.id} className={alert.severity === 'CRITICAL' ? 'border-red-500/20 bg-red-500/2' : ''}>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${alert.severity === 'CRITICAL' ? 'bg-red-500/10 text-red-500' : 'bg-secondary/10 text-secondary'}`}>
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-bold">{alert.type} Alert</p>
                      <p className="text-[10px] text-foreground/40 font-mono"><FormattedTime date={alert.timestamp} /></p>
                    </div>
                    <p className="text-sm text-foreground/70 mt-1">{alert.message}</p>
                    <div className="flex gap-3 mt-4">
                      <button 
                        onClick={() => resolveAlert(alert.id)}
                        className="text-xs font-bold text-primary hover:underline"
                      >
                        Mark as Resolved
                      </button>
                      <button className="text-xs font-bold text-foreground/40 hover:text-foreground">
                        Investigate
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Operational Tasks */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            Escalation Tasks
          </h3>
          <div className="space-y-3">
            {tasks.map((task) => (
              <Card key={task.id} className="group hover:border-primary/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <Badge variant={task.priority === 'HIGH' ? 'error' : 'primary'}>{task.priority}</Badge>
                    <h4 className="text-lg font-bold mt-2 group-hover:text-primary transition-colors">{task.title}</h4>
                    <p className="text-sm text-foreground/50 mt-1">{task.description}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="neutral">{task.status}</Badge>
                    <p className="text-[10px] text-foreground/30 mt-2"><FormattedDate date={task.createdAt} /></p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-primary/20 border-2 border-surface text-[8px] flex items-center justify-center font-bold">AK</div>
                    <div className="w-6 h-6 rounded-full bg-secondary/20 border-2 border-surface text-[8px] flex items-center justify-center font-bold">SM</div>
                  </div>
                  <button className="p-2 hover:bg-foreground/5 rounded-lg text-foreground/30 hover:text-primary transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
