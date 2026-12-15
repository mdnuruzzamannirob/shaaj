"use client";

import { useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Choice, Field, Input, Select, Textarea } from "@/components/ui/field";
import { Alert, EmptyState, ProgressMessage, Skeleton, StatusLabel } from "@/components/ui/feedback";
import { ConfirmDialog, Drawer } from "@/components/ui/overlays";

export function DesignSystemPreview() {
  const [error, setError] = useState<string>();
  const [saved, setSaved] = useState(false);
  const [removed, setRemoved] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("name");
    const isValid = typeof value === "string" && value.trim().length > 0;
    setError(isValid ? undefined : "Enter your name.");
    setSaved(isValid);
    if (!isValid) {
      event.currentTarget.querySelector<HTMLInputElement>("#customer-name")?.focus();
    }
  }

  return (
    <main className="page-shell w-auto self-stretch py-12 sm:py-16">
      <header className="max-w-2xl pb-10">
        <p className="mb-4 text-sm font-semibold text-primary">SHAAJ</p>
        <h1 className="font-serif text-display">Design system</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">Shared controls and interaction states for the storefront and staff portal.</p>
        <p lang="bn" className="mt-4 text-h3">সাজ — সুতির পাঞ্জাবি <span className="tabular-nums">৳১,৯৯০</span></p>
      </header>
      <div className="grid items-start gap-x-10 gap-y-12 lg:grid-cols-2">
        <section aria-labelledby="actions" className="grid gap-4 border-t border-border pt-6">
          <h2 id="actions" className="font-serif text-h2">Actions and overlays</h2>
          <div className="flex flex-wrap gap-3">
            <Button>Continue</Button>
            <Button variant="secondary">Save draft</Button>
            <Button variant="outline">Edit selection</Button>
            <Button variant="ghost">Dismiss</Button>
            <ButtonLink href="#feedback" variant="link">View feedback</ButtonLink>
            <Button disabled>Unavailable</Button>
            <Button pending>Saving…</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <ConfirmDialog
              trigger={<Button variant="destructive">Remove sample item</Button>}
              title="Remove the cotton panjabi?"
              description="One item will be removed from this sample cart."
              confirmLabel="Remove item"
              onConfirm={() => setRemoved(true)}
            />
            <Drawer
              trigger={<Button variant="outline">Open filters</Button>}
              title="Filters"
              description="Choose which products to display."
            >
              <Choice type="checkbox" label="In stock" />
            </Drawer>
          </div>
          <div role="status">{removed && <StatusLabel tone="success">Sample item removed</StatusLabel>}</div>
        </section>
        <section aria-labelledby="forms" className="row-span-2 grid gap-4 border-t border-border pt-6">
          <h2 id="forms" className="font-serif text-h2">Form controls</h2>
          <form noValidate onSubmit={submit} className="grid gap-4 rounded-lg border border-border bg-surface p-5 sm:p-6">
            <Field id="customer-name" label="Name" hint="Enter the name on your order." error={error}>
              {(attributes) => <Input {...attributes} name="name" autoComplete="name" required />}
            </Field>
            <Field id="customer-size" label="Preferred size">
              {(attributes) => (
                <Select {...attributes} name="size" defaultValue="">
                  <option value="">Choose a size</option>
                  <option value="s">Small</option>
                  <option value="m">Medium</option>
                  <option value="l">Large</option>
                </Select>
              )}
            </Field>
            <Field id="customer-note" label="Delivery note">
              {(attributes) => <Textarea {...attributes} name="note" />}
            </Field>
            <Choice type="checkbox" label="Remember my preference" />
            <div><Button type="submit">Save preferences</Button></div>
            <div role="status">{saved && <StatusLabel tone="success">Preferences saved in this preview</StatusLabel>}</div>
          </form>
        </section>
        <section aria-labelledby="feedback" className="grid gap-4 border-t border-border pt-6">
          <h2 id="feedback" className="font-serif text-h2">Feedback</h2>
          <div className="flex flex-wrap gap-2">
            <StatusLabel tone="success">Delivered</StatusLabel>
            <StatusLabel tone="warning">Review required</StatusLabel>
            <StatusLabel tone="danger">Payment failed</StatusLabel>
            <StatusLabel tone="info">Processing</StatusLabel>
            <StatusLabel tone="neutral">Draft</StatusLabel>
          </div>
          <Alert tone="warning" title="Payment is being verified">
            <p>Check the order status before trying another payment.</p>
          </Alert>
          <EmptyState title="No matching products">
            <p className="text-sm text-muted-foreground">Change a filter to see more products.</p>
          </EmptyState>
          <div className="grid gap-2" aria-busy="true">
            <ProgressMessage>Loading products</ProgressMessage>
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </section>
      </div>
    </main>
  );
}
