"use client";

import { ConfirmDialog } from "~/components/confirm-dialog";
import { logout } from "~/app/actions/auth-action";
import { useTransition } from "react";

interface SignOutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignOutDialog({ open, onOpenChange }: SignOutDialogProps) {
  const [isPending, startTransition] = useTransition();

  function handleConfirm() {
    startTransition(async () => {
      await logout();
    });
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Keluar"
      desc="Yakin ingin keluar? Anda perlu masuk lagi untuk mengakses akun Anda."
      confirmText={isPending ? "Keluar..." : "Keluar"}
      handleConfirm={handleConfirm}
      className="sm:max-w-sm"
    />
  );
}
