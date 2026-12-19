import { ArrowRight, Check } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress,
  Separator,
} from "ylui";

import { DemoPanel } from "@/components/demo-panel";
import { ThemeToggle } from "@/components/theme-toggle";

const checklist = [
  "Server Components render static YLUI components directly",
  "Client islands declare their own \"use client\" boundary",
  "One compiled stylesheet — no Tailwind required",
];

export default function Page() {
  return (
    <div className="example-shell">
      <header className="example-header">
        <div>
          <p className="example-title">YLUI × Next.js</p>
          <p className="example-subtitle">App Router integration example</p>
        </div>
        <ThemeToggle />
      </header>

      <section className="example-hero">
        <Badge variant="secondary">React Server Components ready</Badge>
        <h1 style={{ marginTop: 16 }}>A server-rendered page with interactive islands.</h1>
        <p>
          Everything on this page is real YLUI: static cards and copy render on the server, while
          the profile editor, theme switcher and toast host hydrate on the client. Theme state is
          applied before first paint.
        </p>
      </section>

      <main className="example-grid">
        <Card>
          <CardHeader>
            <CardTitle style={{ fontSize: 16 }}>Server Component card</CardTitle>
            <CardDescription>
              This card, checklist and progress bar are rendered on the server.
            </CardDescription>
          </CardHeader>
          <CardContent className="example-stack">
            <ul className="example-stack" style={{ margin: 0, padding: 0, listStyle: "none", gap: 10 }}>
              {checklist.map((item) => (
                <li key={item} className="example-row" style={{ alignItems: "flex-start", flexWrap: "nowrap" }}>
                  <Check
                    style={{ width: 16, height: 16, color: "var(--yl-success)", flexShrink: 0, marginTop: 2 }}
                    aria-hidden="true"
                  />
                  <span className="example-muted">{item}</span>
                </li>
              ))}
            </ul>
            <Separator />
            <div>
              <div className="example-row" style={{ justifyContent: "space-between" }}>
                <span className="example-muted" style={{ color: "var(--yl-foreground)", fontWeight: 500 }}>
                  Integration checklist
                </span>
                <span className="example-muted">100%</span>
              </div>
              <Progress value={100} aria-label="Integration checklist" style={{ marginTop: 10 }} />
            </div>
            <Button variant="outline" asChild>
              <a href="https://nextjs.org/docs/app" target="_blank" rel="noreferrer">
                App Router documentation
                <ArrowRight style={{ width: 16, height: 16 }} aria-hidden="true" />
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle style={{ fontSize: 16 }}>Client Component island</CardTitle>
            <CardDescription>
              Tabs, a dialog, inputs, a switch and a toast — all interactive.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DemoPanel />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
