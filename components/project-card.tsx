import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/data";

export function ProjectCard({ project }: { project: Project }) {
  const features = (project.features || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    <div className="group relative rounded-xl border border-foreground/10 p-5 transition hover:border-foreground/20 hover:shadow-sm shine-wrap shine">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-1 text-sm text-foreground/70">{project.description}</p>
          {features.length > 0 ? (
            <ul className="mt-2 list-disc pl-5 text-sm text-foreground/70">
              {features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-foreground/10 px-2 py-1 text-xs text-foreground/70"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-3">
        {project.live ? (
          <Button asChild size="sm" className="shine-wrap shine">
            <Link href={project.live} target="_blank" rel="noreferrer">Live</Link>
          </Button>
        ) : null}
        {project.github ? (
          <Button asChild size="sm" variant="outline" className="shine-wrap shine">
            <Link href={project.github} target="_blank" rel="noreferrer">GitHub</Link>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
