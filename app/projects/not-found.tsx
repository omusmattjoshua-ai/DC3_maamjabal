import Link from "next/link";

export default function NotFound() {
return (
    <main className="mx-auto max-w-5xl px-6 py-16">
    <p className="text-sm text-neutral-500">404</p>
    <h1 className="mt-3 text-4xl font-bold">Project not found</h1>
    <p className="mt-4 text-neutral-600">This project page does not exist.</p>
    <Link
        href="/"
        className="mt-6 inline-block text-sm underline underline-offset-4"
    >
        Back home
    </Link>
    </main>
);
}
