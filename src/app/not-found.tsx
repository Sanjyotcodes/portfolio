import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-24">
      <div className="w-full max-w-md rounded-xl border border-border bg-bg-surface p-6 font-mono text-sm">
        <p className="text-text-muted">
          <span className="text-accent-code">$</span> cd this-page
        </p>
        <p className="mt-2 text-danger">error: no such route (404)</p>
        <p className="mt-4 text-text-muted">
          <span className="text-accent-code">$</span>{" "}
          <Link href="/" className="text-accent-link hover:underline">
            cd ~
          </Link>
        </p>
      </div>
    </main>
  );
}
