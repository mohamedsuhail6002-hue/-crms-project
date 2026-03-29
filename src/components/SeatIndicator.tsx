import { Badge } from "@/components/ui/badge";

interface SeatIndicatorProps {
  enrolled: number;
  max: number;
  waitlisted?: number;
}

export default function SeatIndicator({ enrolled, max, waitlisted = 0 }: SeatIndicatorProps) {
  const percentage = (enrolled / max) * 100;
  const isFull = enrolled >= max;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Seat Availability</span>
        <span className={`font-semibold ${isFull ? "text-destructive" : "text-emerald"}`}>
          {isFull ? "Full" : `${max - enrolled} seats left`}
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full transition-all ${
            percentage >= 100 ? "bg-destructive" : percentage >= 80 ? "bg-amber" : "bg-emerald"
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{enrolled}/{max} enrolled</span>
        {waitlisted > 0 && <Badge variant="waitlisted" className="text-[10px]">{waitlisted} waitlisted</Badge>}
      </div>
    </div>
  );
}
