import { Badge } from "@/components/ui/badge";
import { formatEuro } from "@/lib/calculations";

export function VarianceBadge({ value, large = false }: { value: number; large?: boolean }) {
  const favorable = value < 0;
  const cls = favorable
    ? "bg-success-bg text-success border-success/30"
    : value > 0
      ? "bg-danger-bg text-danger border-danger/30"
      : "bg-muted text-muted-foreground";
  const label = favorable ? "Favorable" : value > 0 ? "Défavorable" : "Neutre";
  const symbol = favorable ? "✓" : value > 0 ? "✗" : "–";
  return (
    <Badge
      variant="outline"
      className={`${cls} border ${large ? "px-3 py-1 text-sm" : ""} font-semibold`}
    >
      {symbol} {formatEuro(value)} {label}
    </Badge>
  );
}

export function VarianceText({ value }: { value: number }) {
  const favorable = value < 0;
  const cls = favorable ? "text-success" : value > 0 ? "text-danger" : "text-muted-foreground";
  return <span className={`${cls} font-semibold`}>{formatEuro(value)}</span>;
}

export function FormulaBlock({ children }: { children: React.ReactNode }) {
  return <pre className="formula-block">{children}</pre>;
}

export function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <Badge
      variant="outline"
      className="mb-4 bg-primary/5 text-primary border-primary/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider"
    >
      {children}
    </Badge>
  );
}
