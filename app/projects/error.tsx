"use client";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm text-red-600">Project error</p>
      <h1 className="mt-3 text-3xl font-bold">Something went wrong</h1>
      <p className="mt-4 text-neutral-600">{error.message}</p>
      <button
        type="button"
        onClick={retry}
        className="mt-6 cursor-pointer rounded border border-black px-4 py-2 text-sm font-medium"
      >
        Try again
      </button>
    </main>
  );
}
