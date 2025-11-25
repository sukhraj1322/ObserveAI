interface StatusBadgeProps {
  status: 'healthy' | 'warning' | 'critical' | 'info';
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const styles = {
    healthy: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    critical: 'bg-critical/10 text-critical border-critical/20',
    info: 'bg-info/10 text-info border-info/20',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium border ${styles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'healthy' ? 'bg-success' : status === 'warning' ? 'bg-warning' : status === 'critical' ? 'bg-critical' : 'bg-info'}`} />
      {label || status}
    </span>
  );
}
