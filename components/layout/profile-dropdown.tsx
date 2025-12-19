"use client";

import useDialogState from "~/hooks/use-dialog-state";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { SignOutDialog } from "~/components/sign-out-dialog";
import { Suspense } from "react";
import { getInitials } from "~/lib/format";

export function ProfileDropdown() {
  const [open, setOpen] = useDialogState();

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage src={"/avatars/shadcn.jpg"} alt="shadcn" />
              <AvatarFallback>{getInitials("Shadcn Admin")}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col gap-1.5">
              <p className="text-sm leading-none font-medium">Shadcn</p>
              <p className="text-muted-foreground text-xs leading-none">
                Admin
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setOpen(true)}>
            Keluar
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Suspense fallback={null}>
        <SignOutDialog open={!!open} onOpenChange={setOpen} />
      </Suspense>
    </>
  );
}
