import { cn } from "@/lib/utils/cn";
import type { StudentStatus } from "@/types/domain";

type StudentStatusBadgeProps = { status: StudentStatus };

const STATUS_LABEL: Record<StudentStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
};

const STATUS_BADGE_CLASS: Record<StudentStatus, string> = {
  active: "bg-[#e3f1e4] text-text",
  inactive: "bg-gray-100 text-text",
  transferred: "bg-secondary text-text",
};

const STATUS_DOT_CLASS: Record<StudentStatus, string> = {
  active: "bg-green-600",
  inactive: "bg-gray-500",
  transferred: "bg-accent",
};

export function StudentStatusBadge({
  status,
}: StudentStatusBadgeProps): React.JSX.Element {
  const label = STATUS_LABEL[status];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        STATUS_BADGE_CLASS[status],
      )}
    >
      <span
        role="img"
        aria-label={`Indicador de status: ${label}`}
        className={cn("h-2 w-2 rounded-full", STATUS_DOT_CLASS[status])}
      />
      {label}
    </span>
  );
}
