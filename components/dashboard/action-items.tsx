import { ChartCard } from "@/components/common/chart-card";
import { cn } from "@/lib/utils";

interface ActionItemsProps {
  items: { id: string; type: string; title: string; priority: "high" | "medium" | "low"; dueDate: string }[];
}

const priorityColors = {
  high: "bg-naver-red-light text-naver-red",
  medium: "bg-naver-orange-light text-[#e65100]",
  low: "bg-gray-100 dark:bg-gray-800 text-gray-500",
};

const priorityLabels = { high: "긴급", medium: "보통", low: "낮음" };

export function ActionItems({ items }: ActionItemsProps) {
  return (
    <ChartCard title="액션 필요 항목">
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3 rounded-lg border border-border/50 p-3">
            <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", priorityColors[item.priority])}>
              {priorityLabels[item.priority]}
            </span>
            <span className="flex-1 text-[13px] text-foreground">{item.title}</span>
            <span className="text-[11px] text-muted-foreground">{item.dueDate}</span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}
