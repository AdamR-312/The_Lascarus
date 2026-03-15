import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { JOB_STATUS_COLORS, JOB_STATUS_LABELS, JobStatus } from "@/types/jobs";
import Link from "next/link";
import { Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

export async function JobsWidget() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return null;

  const jobs = await prisma.job.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    take: 5,
  });

  const total = await prisma.job.count({ where: { userId: user.id } });
  const active = await prisma.job.count({
    where: { userId: user.id, status: { notIn: ["REJECTED", "WITHDRAWN", "ACCEPTED"] } },
  });

  return (
    <div className="rounded-xl border border-border bg-card p-4 col-span-2 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
          <Briefcase size={14} /> Job Tracker
        </h2>
        <Link href="/jobs" className="text-xs text-primary hover:underline">
          View all →
        </Link>
      </div>
      <div className="flex gap-4 text-sm">
        <div>
          <span className="text-2xl font-bold">{active}</span>
          <span className="text-xs text-muted-foreground ml-1">active</span>
        </div>
        <div>
          <span className="text-2xl font-bold">{total}</span>
          <span className="text-xs text-muted-foreground ml-1">total</span>
        </div>
      </div>
      <ul className="divide-y divide-border">
        {jobs.map((job) => (
          <li key={job.id} className="py-2 flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{job.company}</p>
              <p className="text-xs text-muted-foreground truncate">{job.role}</p>
            </div>
            <span
              className={cn(
                "ml-3 shrink-0 text-xs text-white px-2 py-0.5 rounded-full",
                JOB_STATUS_COLORS[job.status as JobStatus]
              )}
            >
              {JOB_STATUS_LABELS[job.status as JobStatus]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
