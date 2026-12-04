import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-24">
      <p className="text-sm text-neutral-500">Personal portfolio</p>
      <h1 className="mt-4 max-w-2xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
        Hi, I&apos;m Matt.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
        I build simple, useful websites and applications.
      </p>
      <div className="mt-8 flex gap-5 text-sm font-medium">
        <Link href="/projects" className="text-black underline underline-offset-4">
          View projects
        </Link>
        <Link href="/about" className="text-neutral-600 underline underline-offset-4 hover:text-black">
          About me
        </Link>
      </div>
    </main>
  );
}
