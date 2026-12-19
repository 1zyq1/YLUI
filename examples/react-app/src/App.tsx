import { useState } from "react";
import {
  ArrowRight,
  Check,
  Monitor,
  Moon,
  Sun,
  Trash2,
} from "lucide-react";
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
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  Input,
  Label,
  Progress,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useTheme,
  useToast,
  type Theme,
} from "ylui";

const steps = [
  "Render YLUI components from any React 19 app",
  "Import one compiled stylesheet in main.tsx",
  "Switch light, dark and system themes without flicker",
];

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" aria-label={`Change theme, current: ${theme}`}>
          <Icon className="vite-icon" aria-hidden="true" />
          {theme[0]?.toUpperCase()}
          {theme.slice(1)}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" style={{ width: 160 }}>
        <DropdownMenuLabel>Theme</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={theme} onValueChange={(value) => setTheme(value as Theme)}>
          <DropdownMenuRadioItem value="light" closeOnSelect>
            Light
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark" closeOnSelect>
            Dark
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system" closeOnSelect>
            System
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function App() {
  const { toast } = useToast();
  const [projectName, setProjectName] = useState("ylui-starter");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [taskOpen, setTaskOpen] = useState(true);
  const [dangerOpen, setDangerOpen] = useState(false);

  return (
    <div className="vite-shell">
      <header className="vite-header">
        <div>
          <p className="vite-brand-name">YLUI × Vite</p>
          <p className="vite-brand-meta">React 19 integration example</p>
        </div>
        <ThemeSwitcher />
      </header>

      <section className="vite-hero">
        <Badge variant="secondary">Vite + React + TypeScript</Badge>
        <h1>YLUI works anywhere React 19 runs.</h1>
        <p>
          This app is bundled with Vite. It imports the published ESM entry point and one compiled
          stylesheet — no Tailwind, no extra UI runtime, no configuration beyond the provider tree.
        </p>
      </section>

      <main className="vite-grid">
        <Card>
          <CardHeader>
            <CardTitle style={{ fontSize: 16 }}>Build settings</CardTitle>
            <CardDescription>Edit the project name and review the generated steps.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="details">
              <TabsList aria-label="Build settings">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="steps">Steps</TabsTrigger>
              </TabsList>
              <TabsContent value="details">
                <div className="vite-stack">
                  <div className="vite-field">
                    <Label htmlFor="vite-project">Project name</Label>
                    <Input
                      id="vite-project"
                      value={projectName}
                      onChange={(event) => setProjectName(event.target.value)}
                    />
                  </div>
                  <div className="vite-between">
                    <div>
                      <p className="vite-muted">
                        <span className="vite-strong">Strict mode</span>
                      </p>
                      <p className="vite-muted">TypeScript strict mode is enabled.</p>
                    </div>
                    <Badge variant="success">Ready</Badge>
                  </div>
                  <Separator />
                  <div>
                    <div className="vite-between">
                      <span className="vite-muted">
                        <span className="vite-strong">Configuration progress</span>
                      </span>
                      <span className="vite-muted">80%</span>
                    </div>
                    <Progress value={80} aria-label="Configuration progress" style={{ marginTop: 8 }} />
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="steps">
                <ul className="vite-checklist">
                  {steps.map((step) => (
                    <li key={step}>
                      <Check aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="vite-row">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  Publish project
                  <ArrowRight className="vite-icon" aria-hidden="true" />
                </Button>
              </DialogTrigger>
              <DialogContent closeLabel="Close dialog">
                <DialogHeader>
                  <DialogTitle>Publish {projectName || "project"}?</DialogTitle>
                  <DialogDescription>
                    Publishing creates a new immutable version. You can still edit the project
                    afterwards.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      setDialogOpen(false);
                      toast({
                        title: "Project published",
                        description: `${projectName || "ylui-starter"} is now available to your team.`,
                        variant: "success",
                        action: {
                          label: "Undo",
                          onClick: () =>
                            toast({ title: "Rolled back", description: "The previous version is live." }),
                        },
                      });
                    }}
                  >
                    Publish
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button variant="outline" onClick={() => setDialogOpen(true)}>
              Preview dialog
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle style={{ fontSize: 16 }}>Interactive controls</CardTitle>
            <CardDescription>State, tabs, dialogs and toasts demonstrated with YLUI.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="vite-stack">
              <div className="vite-between">
                <div>
                  <p className="vite-muted">
                    <span className="vite-strong">Onboarding tasks</span>
                  </p>
                  <p className="vite-muted">{taskOpen ? "2 remaining" : "All complete"}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => setTaskOpen((value) => !value)}>
                  {taskOpen ? "Complete all" : "Restore"}
                </Button>
              </div>
              <Separator />
              <div className="vite-row">
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="outline">Outline</Badge>
              </div>
              <p className="vite-muted">
                Components inherit the active theme automatically. Toggle light, dark and system
                modes from the menu in the header.
              </p>
              <AlertDialog open={dangerOpen} onOpenChange={setDangerOpen}>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" style={{ justifySelf: "flex-start" }}>
                    <Trash2 className="vite-icon" aria-hidden="true" />
                    Delete project
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete {projectName || "project"}?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This permanently removes the project and its deployment history. This action
                      cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Keep project</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() =>
                        toast({
                          title: "Project deleted",
                          description: `${projectName || "ylui-starter"} was removed from this workspace.`,
                          variant: "error",
                        })
                      }
                    >
                      Delete project
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
