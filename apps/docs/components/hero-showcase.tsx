"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Checkbox,
  Progress,
  Separator,
} from "ylui";

interface Task {
  id: string;
  title: string;
  meta: string;
  tag: string;
  done: boolean;
}

const initialTasks: Task[] = [
  {
    id: "tokens",
    title: "Finalize design tokens",
    meta: "Color, radius, motion and typography",
    tag: "Design",
    done: true,
  },
  {
    id: "a11y",
    title: "Audit keyboard navigation",
    meta: "Every overlay, menu and date control",
    tag: "A11y",
    done: true,
  },
  {
    id: "docs",
    title: "Publish component documentation",
    meta: "Live previews, code and API tables",
    tag: "Docs",
    done: true,
  },
  {
    id: "release",
    title: "Tag the first public release",
    meta: "v0.1.0 · npm package and changeset",
    tag: "Release",
    done: false,
  },
];

import { useDocsLocale } from "@/lib/i18n/use-docs-locale";

const initialTasksZh: Task[] = [
  { id: "tokens", title: "敲定设计令牌", meta: "颜色、圆角、动效与字体", tag: "设计", done: true },
  { id: "a11y", title: "审查键盘导航", meta: "每一个浮层、菜单与日期控件", tag: "无障碍", done: true },
  { id: "docs", title: "发布组件文档", meta: "实时预览、代码与 API 表格", tag: "文档", done: true },
  { id: "release", title: "创建首个公开版本", meta: "v0.1.0 · npm 包与 changeset", tag: "发布", done: false },
];

export function HeroShowcase() {
  const zh = useDocsLocale() === "zh";
  const [tasks, setTasks] = useState(zh ? initialTasksZh : initialTasks);
  const completed = tasks.filter((task) => task.done).length;
  const percent = Math.round((completed / tasks.length) * 100);

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div
        className="absolute -inset-8 -z-10 rounded-[32px] bg-[var(--yl-primary-soft)] blur-3xl"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-[14px] border border-border bg-surface shadow-[var(--yl-shadow-lg)]">
        <div className="flex h-11 items-center gap-3 border-b border-border bg-background/70 px-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-muted ring-1 ring-border" />
            <span className="size-2.5 rounded-full bg-muted ring-1 ring-border" />
            <span className="size-2.5 rounded-full bg-muted ring-1 ring-border" />
          </div>
          <div className="mx-auto flex h-6 min-w-0 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-[11px] text-muted-foreground">
            <Lock className="size-2.5 shrink-0" aria-hidden="true" />
            <span className="truncate">app.ylui.dev/overview</span>
          </div>
          <Badge variant="secondary" size="sm" className="hidden sm:inline-flex">
            {zh ? "实时演示" : "Live demo"}
          </Badge>
        </div>

        <div className="grid gap-5 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
                {zh ? "工作区" : "Workspace"}
              </p>
              <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                {zh ? "发布清单" : "Launch checklist"}
              </h3>
            </div>
            <Badge variant={percent === 100 ? "success" : "primary"} size="sm">
              <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
              {zh
                ? percent === 100
                  ? "可以发布"
                  : "进展顺利"
                : percent === 100
                  ? "Ready to ship"
                  : "On track"}
            </Badge>
          </div>

          <div className="grid gap-0.5">
            {tasks.map((task) => (
              <label
                key={task.id}
                className="flex cursor-pointer items-start gap-3 rounded-[8px] px-2 py-2.5 transition-colors hover:bg-muted/55"
              >
                <Checkbox
                  className="mt-0.5"
                  checked={task.done}
                  onCheckedChange={(checked) =>
                    setTasks((current) =>
                      current.map((item) =>
                        item.id === task.id ? { ...item, done: checked === true } : item,
                      ),
                    )
                  }
                />
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[13px] font-medium transition-colors ${
                      task.done ? "text-muted-foreground line-through" : "text-foreground"
                    }`}
                  >
                    {task.title}
                  </span>
                  <span className="mt-0.5 block text-[12px] text-muted-foreground">
                    {task.meta}
                  </span>
                </span>
                <Badge variant="secondary" size="sm" className="hidden sm:inline-flex">
                  {task.tag}
                </Badge>
              </label>
            ))}
          </div>

          <Separator />

          <div className="rounded-[10px] border border-border bg-background p-4">
            <div className="flex items-center justify-between gap-3 text-[12px]">
              <span className="font-medium text-foreground">
                {zh ? "发布就绪度" : "Release readiness"}
              </span>
              <span className="text-muted-foreground tabular-nums">{percent}%</span>
            </div>
            <Progress
              value={percent}
              aria-label={zh ? "发布就绪度" : "Release readiness"}
              className="mt-2.5"
            />
            <div className="mt-3.5 flex items-center justify-between gap-3">
              <div className="flex -space-x-2">
                {["AL", "GH", "AT"].map((initials) => (
                  <Avatar
                    key={initials}
                    size="sm"
                    className="ring-2 ring-background"
                  >
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <span className="text-[11px] text-muted-foreground">
                {zh
                  ? `已完成 ${completed} / ${tasks.length} 项任务`
                  : `${completed} of ${tasks.length} tasks complete`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
