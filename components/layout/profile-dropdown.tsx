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
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { SignOutDialog } from "~/components/sign-out-dialog";
import { Suspense } from "react";
import { getInitials } from "~/lib/format";
import { LogOut } from "lucide-react";

type ProfileUser = {
  name: string;
  email: string;
  avatar?: string;
};

export function ProfileDropdown({ user }: { user: ProfileUser }) {
  const [open, setOpen] = useDialogState();

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={user.avatar || "/avatars/shadcn.jpg"}
                alt="shadcn"
              />
              <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col gap-1.5">
              <p className="text-sm leading-none font-medium">{user?.email}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setOpen(true)}>
            <LogOut />
            Keluar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Suspense fallback={null}>
        <SignOutDialog open={!!open} onOpenChange={setOpen} />
      </Suspense>
    </>
  );
}
