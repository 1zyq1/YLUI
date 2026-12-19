"use client";

import { useState, type FormEvent } from "react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "ylui";

export function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Ada Lovelace");
  const [savedName, setSavedName] = useState("Ada Lovelace");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavedName(name.trim() || "Ada Lovelace");
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-[13px] text-muted-foreground">
        Signed in as <span className="font-medium text-foreground">{savedName}</span>
      </p>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Edit profile</Button>
        </DialogTrigger>
        <DialogContent closeLabel="Close dialog">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Update how your name appears across the workspace.
            </DialogDescription>
          </DialogHeader>

          <form className="mt-5 grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-1.5">
              <Label htmlFor="demo-dialog-name">Display name</Label>
              <Input
                id="demo-dialog-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="demo-dialog-email">Email</Label>
              <Input
                id="demo-dialog-email"
                type="email"
                defaultValue="ada@ylui.dev"
                autoComplete="email"
              />
              <p className="text-[12px] text-muted-foreground">Used for account notifications.</p>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
