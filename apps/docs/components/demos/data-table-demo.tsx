"use client";

import { FolderGit2 } from "lucide-react";
import {
  Badge,
  DataTable,
  type BadgeProps,
  type DataTableColumn,
} from "ylui";

interface Deployment {
  id: string;
  project: string;
  environment: "Production" | "Preview" | "Staging";
  status: "Ready" | "Building" | "Failed";
  duration: number;
  date: string;
}

const deployments: Deployment[] = [
  { id: "dep_8f2a", project: "web-app", environment: "Production", status: "Ready", duration: 42, date: "2026-01-18" },
  { id: "dep_7c1d", project: "docs-site", environment: "Preview", status: "Building", duration: 18, date: "2026-01-18" },
  { id: "dep_6b9e", project: "api-gateway", environment: "Production", status: "Ready", duration: 67, date: "2026-01-17" },
  { id: "dep_5a4c", project: "web-app", environment: "Staging", status: "Failed", duration: 9, date: "2026-01-17" },
  { id: "dep_4e3f", project: "mobile-api", environment: "Preview", status: "Ready", duration: 31, date: "2026-01-16" },
  { id: "dep_3d2b", project: "docs-site", environment: "Production", status: "Ready", duration: 38, date: "2026-01-16" },
  { id: "dep_2c1a", project: "api-gateway", environment: "Staging", status: "Ready", duration: 54, date: "2026-01-15" },
  { id: "dep_1b0f", project: "web-app", environment: "Preview", status: "Ready", duration: 25, date: "2026-01-15" },
];

const environmentVariant: Record<Deployment["environment"], BadgeProps["variant"]> = {
  Production: "primary",
  Preview: "info",
  Staging: "outline",
};

const statusVariant: Record<Deployment["status"], BadgeProps["variant"]> = {
  Ready: "success",
  Building: "warning",
  Failed: "destructive",
};

const columns: DataTableColumn<Deployment>[] = [
  {
    id: "project",
    header: "Project",
    sortable: true,
    cell: (row) => (
      <span className="inline-flex items-center gap-2 font-medium text-foreground">
        <FolderGit2 className="size-3.5 text-muted-foreground" aria-hidden="true" />
        {row.project}
      </span>
    ),
  },
  {
    id: "environment",
    header: "Environment",
    cell: (row) => (
      <Badge variant={environmentVariant[row.environment]} size="sm">
        {row.environment}
      </Badge>
    ),
  },
  {
    id: "status",
    header: "Status",
    cell: (row) => (
      <Badge variant={statusVariant[row.status]} size="sm">
        {row.status}
      </Badge>
    ),
  },
  {
    id: "duration",
    header: "Duration",
    sortable: true,
    align: "right",
    cell: (row) => <span className="tabular-nums text-muted-foreground">{row.duration}s</span>,
  },
  {
    id: "date",
    header: "Date",
    sortable: true,
    align: "right",
    cell: (row) => <span className="tabular-nums text-muted-foreground">{row.date}</span>,
  },
];

export function DataTableDemo() {
  return (
    <div className="w-full max-w-3xl">
      <DataTable
        data={deployments}
        columns={columns}
        getRowId={(row) => row.id}
        selectable
        pagination
        pageSize={5}
        defaultSort={{ columnId: "date", direction: "desc" }}
        caption="Recent deployments"
      />
    </div>
  );
}
