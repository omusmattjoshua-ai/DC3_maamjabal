import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Demo delay: keep this two-second pause so the loading screen can be seen.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project is currently unavailable.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <Link
        href="/projects"
        className="text-sm text-neutral-600 underline underline-offset-4 hover:text-black"
      >
        ← Back to projects
      </Link>
      <article className="mt-10 border-t pt-8">
        <p className="text-sm text-neutral-500">Project</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
          {project.description}
        </p>
        <FavoriteButton />
      </article>
    </main>
  );
}
