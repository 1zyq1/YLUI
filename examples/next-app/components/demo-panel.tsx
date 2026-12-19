"use client";

import { useState, type FormEvent } from "react";
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
} from "ylui";

export function DemoPanel() {
  const { toast } = useToast();
  const [name, setName] = useState("Ada Lovelace");
  const [savedName, setSavedName] = useState("Ada Lovelace");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [previews, setPreviews] = useState(true);

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextName = name.trim() || "Ada Lovelace";
    setSavedName(nextName);
    setDialogOpen(false);
    toast({
      title: "Profile updated",
      description: `Your display name is now ${nextName}.`,
      variant: "success",
    });
  };

  return (
    <div className="example-stack">
      <Tabs defaultValue="profile">
        <TabsList aria-label="Account sections">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <div className="example-stack">
            <div className="example-field">
              <Label htmlFor="example-name">Display name</Label>
              <Input id="example-name" value={name} onChange={(event) => setName(event.target.value)} />
            </div>
            <p className="example-muted">
              Saved as <strong style={{ color: "var(--yl-foreground)" }}>{savedName}</strong>.
            </p>
            <div className="example-row">
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button>Edit in dialog</Button>
                </DialogTrigger>
                <DialogContent closeLabel="Close dialog">
                  <DialogHeader>
                    <DialogTitle>Confirm display name</DialogTitle>
                    <DialogDescription>
                      This name is shown to everyone in the workspace.
                    </DialogDescription>
                  </DialogHeader>
                  <form className="example-stack" style={{ marginTop: 20 }} onSubmit={handleSave}>
                    <div className="example-field">
                      <Label htmlFor="dialog-name">Display name</Label>
                      <Input
                        id="dialog-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoFocus
                      />
                    </div>
                    <DialogFooter>
                      <Button type="submit">Save name</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
              <Button
                variant="outline"
                onClick={() =>
                  toast({
                    title: "Preview link copied",
                    description: "Share it with your team to collect feedback.",
                  })
                }
              >
                Show toast
              </Button>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="preferences">
          <div className="example-stack">
            <div className="example-row" style={{ justifyContent: "space-between" }}>
              <div>
                <p className="example-muted" style={{ color: "var(--yl-foreground)", fontWeight: 500 }}>
                  Deployment previews
                </p>
                <p className="example-muted">Create a preview URL for every pull request.</p>
              </div>
              <Switch
                aria-label="Deployment previews"
                checked={previews}
                onCheckedChange={setPreviews}
              />
            </div>
            <Separator />
            <div className="example-row">
              <Badge variant={previews ? "success" : "secondary"}>
                {previews ? "Previews enabled" : "Previews paused"}
              </Badge>
              <Badge variant="primary">Pro plan</Badge>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
