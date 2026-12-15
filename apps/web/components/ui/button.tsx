import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";

const buttonStyles = cva(
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-center text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:border-transparent disabled:bg-disabled disabled:text-muted-foreground motion-reduce:transition-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed",
        secondary: "bg-subtle text-foreground hover:bg-hover active:bg-primary-subtle",
        outline: "border border-input bg-surface text-foreground hover:bg-subtle active:bg-hover",
        ghost: "text-foreground hover:bg-subtle active:bg-hover",
        link: "text-primary underline underline-offset-4 hover:text-primary-hover",
        destructive: "bg-destructive text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed",
        icon: "px-2 text-foreground hover:bg-subtle active:bg-hover",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonProps = ComponentPropsWithRef<"button"> & VariantProps<typeof buttonStyles> & {
  pending?: boolean;
};

export function Button({
  variant,
  className,
  type = "button",
  disabled,
  pending = false,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={buttonStyles({ variant, className })}
    />
  );
}

export function ButtonLink({
  variant,
  className,
  asChild = false,
  ...props
}: ComponentPropsWithRef<"a"> & VariantProps<typeof buttonStyles> & { asChild?: boolean }) {
  const Link = asChild ? Slot : "a";
  return <Link {...props} className={buttonStyles({ variant, className })} />;
}
