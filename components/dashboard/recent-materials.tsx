import { ChartCard } from "@/components/common/chart-card";
import { StatusBadge } from "@/components/common/status-badge";
import { MATERIAL_STATUS_LABELS } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";

interface RecentMaterialsProps {
  materials: { id: string; name: string; status: string; registeredAt: string }[];
}

export function RecentMaterials({ materials }: RecentMaterialsProps) {
  return (
    <ChartCard title="최근 등록 소재">
      <div className="space-y-2">
        {materials.map((m) => (
          <div key={m.id} className="flex items-center justify-between rounded-lg border border-border/50 p-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-foreground">{m.name}</p>
              <p className="text-[11px] text-muted-foreground">{formatDateTime(m.registeredAt)}</p>
            </div>
            <StatusBadge status={m.status} label={MATERIAL_STATUS_LABELS[m.status] ?? m.status} />
          </div>
        ))}
      </div>
    </ChartCard>
  );
}
