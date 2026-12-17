import { Suspense } from "react";

async function getBackendStatus() {
  try {
    const res = await fetch(`${process.env.API_URL}/health`, {
      cache: "no-store",
    });
    if (!res.ok) {
      return `Backend responded with status ${res.status}`;
    }
    const data = await res.json();
    return `Backend status: ${data.status}`;
  } catch {
    return "Cannot reach the backend. Is it running on port 3000?";
  }
}

async function BackendStatus() {
  const message = await getBackendStatus();
  return <p className="mt-2 text-sm">{message}</p>;
}

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <div className="rounded-xl border border-gray-300 p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Budget App</h1>
        <Suspense
          fallback={<p className="mt-2 text-sm">Checking backend...</p>}
        >
          <BackendStatus />
        </Suspense>
      </div>
    </main>
  );
}
