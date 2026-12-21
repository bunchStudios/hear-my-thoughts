import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding whitespace-nowrap transition-all outline-none select-none active:not-aria-[haspopup]:translate-y-px focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-accent text-accent-foreground font-bold uppercase tracking-[0.05em] border-2 border-foreground transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent/90 active:translate-y-0",
        accent:
          "bg-foreground text-primary-foreground font-semibold border-2 border-foreground transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "bg-secondary text-secondary-foreground font-medium hover:bg-secondary/70",
        outline:
          "border-2 border-foreground bg-surface text-foreground font-semibold transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-butter-soft active:translate-y-0",
        ghost:
          "bg-transparent text-foreground hover:bg-secondary",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-foreground underline underline-offset-4 decoration-1 hover:decoration-accent",
      },
      size: {
        default: "h-11 gap-2 rounded-full px-6 text-sm",
        sm: "h-9 gap-1.5 rounded-full px-4 text-sm",
        lg: "h-13 gap-2 rounded-full px-8 text-base",
        icon: "size-10 rounded-full",
        "icon-sm": "size-8 rounded-full",
        "icon-lg": "size-12 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  loading = false,
  disabled,
  children,
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & { loading?: boolean }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {loading ? <Loader2 className="animate-spin" /> : children}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };
