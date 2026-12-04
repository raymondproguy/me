import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/primitives";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getAllProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects by Raymond Nicholas: the CrydenSync ecosystem and other web applications.",
};

const groups = [
  { category: "Open Source", title: "CrydenSync ecosystem" },
  { category: "Web Applications", title: "Other projects" },
] as const;

export default function ProjectsPage() {
  const all = getAllProjects();

  return (
    <Section className="pt-8 sm:pt-10">
      <Eyebrow>Projects</Eyebrow>
      <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">Projects</h1>
      <p className="mt-3 max-w-xl text-(--color-fg-muted)">
        Most of my work is CrydenSync, an open-source authentication ecosystem. Each part has its own repository on
        GitHub.
      </p>

      {groups.map((group) => {
        const projects = all.filter((p) => p.category === group.category);
        if (projects.length === 0) return null;
        return (
          <div key={group.category} className="mt-8">
            <h2 className="mb-5 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
              {group.title}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        );
      })}
    </Section>
  );
}
