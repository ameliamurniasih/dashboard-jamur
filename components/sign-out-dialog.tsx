"use client";

import { ConfirmDialog } from "~/components/confirm-dialog";

interface SignOutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignOutDialog({ open, onOpenChange }: SignOutDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Keluar"
      desc="Yakin ingin keluar? Anda perlu masuk lagi untuk mengakses akun Anda."
      confirmText="Keluar"
      handleConfirm={() => {}}
      className="sm:max-w-sm"
    />
  );
}
