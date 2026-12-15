"use client";

import * as AlertDialog from "@radix-ui/react-alert-dialog";
import * as Dialog from "@radix-ui/react-dialog";
import type { ReactElement, ReactNode } from "react";
import { Button } from "./button";

const overlay = "fixed inset-0 z-40 bg-overlay";
const dialog = "fixed inset-x-4 top-1/2 z-50 mx-auto grid max-h-[calc(100dvh-2rem)] max-w-md -translate-y-1/2 gap-4 overflow-y-auto rounded-xl bg-surface p-6 shadow-overlay";
const titleStyle = "text-h3 font-semibold";
const descriptionStyle = "text-muted-foreground";

export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel,
  onConfirm,
}: {
  trigger: ReactElement;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className={overlay} />
        <AlertDialog.Content className={dialog}>
          <AlertDialog.Title className={titleStyle}>{title}</AlertDialog.Title>
          <AlertDialog.Description className={descriptionStyle}>{description}</AlertDialog.Description>
          <div className="flex flex-wrap justify-end gap-3">
            <AlertDialog.Cancel asChild><Button variant="outline">Cancel</Button></AlertDialog.Cancel>
            <AlertDialog.Action asChild><Button variant="destructive" onClick={onConfirm}>{confirmLabel}</Button></AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

export function Drawer({
  trigger,
  title,
  description,
  children,
}: { trigger: ReactElement; title: string; description: string; children: ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={overlay} />
        <Dialog.Content className="fixed inset-y-0 end-0 z-50 grid w-full max-w-sm content-start gap-4 overflow-y-auto bg-surface p-6 shadow-overlay">
          <Dialog.Title className={titleStyle}>{title}</Dialog.Title>
          <Dialog.Description className={descriptionStyle}>{description}</Dialog.Description>
          {children}
          <Dialog.Close asChild><Button variant="outline">Close</Button></Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
