import { Inbox, Users, Building2, Mail, Monitor, Film, Megaphone, CalendarDays, BarChart3, Bell, type LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  inbox: Inbox,
  users: Users,
  building: Building2,
  mail: Mail,
  monitor: Monitor,
  film: Film,
  megaphone: Megaphone,
  calendar: CalendarDays,
  chart: BarChart3,
  bell: Bell,
};

interface EmptyStateProps {
  icon?: LucideIcon | string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  const Icon = typeof icon === "string" ? (ICON_MAP[icon] ?? Inbox) : (icon ?? Inbox);

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Icon className="mb-3 h-10 w-10 text-muted-foreground/50" />
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {description && <p className="mt-1 text-[13px] text-muted-foreground">{description}</p>}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-4 rounded-[10px] bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:bg-naver-green-hover"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
