import type React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

export type MetricCardProps = {
  title?: string;
  description?: string;
  title_current?: string;
  title_last?: string;
  total?: number;
  current?: number;
  last?: number;
  changePct?: number | null;
  icon?: IconType;
};

export default function MetricCard({
  title = "Metric",
  description = "",
  title_current = "",
  title_last = "",
  total = 0,
  current = 0,
  last = 0,
  changePct = 0,
  icon: Icon,
}: MetricCardProps) {
  const isUp = (changePct ?? 0) > 0;
  const isDown = (changePct ?? 0) < 0;
  const color = isUp
    ? "text-emerald-600 dark:text-emerald-500"
    : isDown
    ? "text-rose-600 dark:text-rose-500"
    : "text-muted-foreground";

  const formattedChange =
    changePct === null ? "" : `${Math.abs(changePct).toFixed(1)}%`;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardDescription>{title}</CardDescription>
          <CardTitle className="text-2xl tabular-nums">
            {total.toLocaleString()}
          </CardTitle>
        </div>
        {Icon ? (
          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
            <Icon className="h-5 w-5 text-muted-foreground" />
          </div>
        ) : null}
      </CardHeader>
      <CardContent>
        <div className="text-sm text-muted-foreground">{description}</div>
        <div className="mt-3 flex items-center gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">{title_current}</span>{" "}
            <span className="font-medium tabular-nums text-blue-500">
              {current.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground">{title_last}</span>{" "}
            <span className="font-medium tabular-nums text-blue-500">
              {last.toLocaleString()}
            </span>
          </div>
          <div
            className={cn("ml-auto flex items-center gap-1 font-medium", color)}
          >
            {isUp ? (
              <ArrowUpRight className="h-4 w-4" />
            ) : isDown ? (
              <ArrowDownRight className="h-4 w-4" />
            ) : null}
            <span className="tabular-nums">{formattedChange}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
