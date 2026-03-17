import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
        <h1 className="text-2xl font-bold">Task Manager</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage your work with a clean dashboard.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/login"
            className="rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-slate-200 px-4 py-2 transition hover:bg-slate-50"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
