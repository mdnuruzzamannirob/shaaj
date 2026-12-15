import type { ComponentPropsWithRef, ReactNode } from "react";

const controlStyles = "block min-h-11 w-full min-w-0 rounded-md border border-input bg-surface px-3 py-2 text-foreground placeholder:text-muted-foreground aria-invalid:border-destructive disabled:bg-disabled disabled:text-muted-foreground";

export function Input({ className, ...props }: ComponentPropsWithRef<"input">) {
  return <input {...props} className={[controlStyles, className].filter(Boolean).join(" ")} />;
}

export function Textarea({ className, ...props }: ComponentPropsWithRef<"textarea">) {
  return <textarea {...props} className={[controlStyles, "min-h-24", className].filter(Boolean).join(" ")} />;
}

export function Select({ className, ...props }: ComponentPropsWithRef<"select">) {
  return <select {...props} className={[controlStyles, className].filter(Boolean).join(" ")} />;
}

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: (control: {
    id: string;
    "aria-invalid"?: true;
    "aria-describedby"?: string;
  }) => ReactNode;
};

export function Field({ id, label, hint, error, children }: FieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return (
    <div className="grid gap-2">
      <label className="font-semibold" htmlFor={id}>{label}</label>
      {hint && <p id={`${id}-hint`} className="text-sm text-muted-foreground">{hint}</p>}
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy || undefined,
      })}
      {error && <p id={`${id}-error`} className="text-sm font-medium text-destructive">{error}</p>}
    </div>
  );
}

export function Choice({
  label,
  type,
  ...props
}: Omit<ComponentPropsWithRef<"input">, "type"> & {
  label: string;
  type: "checkbox" | "radio";
}) {
  return (
    <label className="flex min-h-11 w-fit items-center gap-3">
      <input {...props} type={type} className="size-5 shrink-0 accent-primary" />
      <span>{label}</span>
    </label>
  );
}
