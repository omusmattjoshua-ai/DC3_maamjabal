import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm text-neutral-500">About</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">About me</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
        I enjoy learning new technologies and turning ideas into clear, usable websites. I am interested in design, development, and solving practical problems.
      </p>
      <Link href="/projects" className="mt-8 inline-block text-sm font-medium underline underline-offset-4">
        View my projects
      </Link>
    </main>
  );
}
