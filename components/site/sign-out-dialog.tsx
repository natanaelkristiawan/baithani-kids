"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { signOutAction } from "@/lib/auth-actions";

export function SignOutDialog({ trigger }: { trigger: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-title-lg text-deep-indigo">
            Sign out?
          </DialogTitle>
          <DialogDescription className="text-body-sm text-muted-slate">
            You will need to sign in again to manage classes or check
            attendance.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2">
          <DialogClose asChild>
            <Button
              type="button"
              variant="outline"
              className="rounded-full border-light-outline px-5 py-2 text-label-lg text-deep-indigo hover:bg-soft-lavender"
            >
              Cancel
            </Button>
          </DialogClose>
          <form action={signOutAction}>
            <Button
              type="submit"
              className="w-full rounded-full bg-destructive px-5 py-2 text-label-lg text-white hover:bg-destructive/90"
            >
              Sign out
            </Button>
          </form>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
