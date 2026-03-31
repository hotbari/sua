import { KpiCard } from "@/components/common/kpi-card";
import type { KpiData } from "@/lib/types";

interface KpiSectionProps {
  kpis: KpiData[];
}

export function KpiSection({ kpis }: KpiSectionProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi, i) => (
        <KpiCard key={i} data={kpi} />
      ))}
    </div>
  );
}
