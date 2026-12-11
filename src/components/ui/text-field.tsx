import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export const textFieldVariants = cva(
  "rounded-card bg-surface text-text placeholder:text-muted focus-visible:outline-focus disabled:bg-neutral-soft w-full border font-sans transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-border",
        error: "border-danger text-danger",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export type TextFieldProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> &
  VariantProps<typeof textFieldVariants>;

export function TextField({
  className,
  variant,
  size,
  type = "text",
  "aria-invalid": ariaInvalid,
  ...props
}: TextFieldProps): React.JSX.Element {
  return (
    <input
      type={type}
      aria-invalid={variant === "error" ? true : ariaInvalid}
      className={cn(textFieldVariants({ variant, size }), className)}
      {...props}
    />
  );
}
