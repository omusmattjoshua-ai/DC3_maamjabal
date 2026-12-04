import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects | Matt",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm text-neutral-500">Selected work</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">My Projects</h1>

      <div className="mt-10 divide-y border-y">
        {projects.map((project) => (
          <Link
            href={`/projects/${project.slug}`}
            key={project.slug}
            className="block py-6 no-underline"
          >
            <h2 className="text-xl font-semibold text-black">{project.name}</h2>
            <p className="mt-2 leading-7 text-neutral-600">
              {project.description}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}