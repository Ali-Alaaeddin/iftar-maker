import Link from "next/link";

export default function PreferencesPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Preferences</h1>
        <p className="text-gray-600 mb-6">
          This page will let the user choose cuisine and cooking time.
        </p>

        <div className="rounded-xl border p-6 mb-6">
          <p className="text-gray-700">Preferences form will go here.</p>
        </div>

        <Link
          href="/recommendations"
          className="inline-block rounded-xl bg-black px-5 py-3 text-white"
        >
          Generate Meals
        </Link>
      </div>
    </main>
  );
}