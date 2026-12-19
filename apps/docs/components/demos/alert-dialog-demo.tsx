"use client";

import { useState } from "react";
import { Trash2, TriangleAlert } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Badge,
  Button,
} from "ylui";

export function AlertDialogDemo() {
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">
            <Trash2 className="size-4" aria-hidden="true" />
            Delete workspace
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <span className="mb-2 inline-flex size-9 items-center justify-center rounded-full bg-[var(--yl-destructive-soft)] text-[var(--yl-destructive)]">
              <TriangleAlert className="size-4" aria-hidden="true" />
            </span>
            <AlertDialogTitle>Delete workspace?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes{" "}
              <strong className="font-medium text-foreground">acme-production</strong> and all 12
              projects inside it. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep workspace</AlertDialogCancel>
            <AlertDialogAction onClick={() => setDeleted(true)}>Delete workspace</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {deleted ? (
        <Badge variant="success" role="status">
          Workspace deleted in this preview
        </Badge>
      ) : (
        <p className="text-[12px] text-muted-foreground">
          The destructive action requires an explicit confirmation.
        </p>
      )}
    </div>
  );
}
