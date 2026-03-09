import Link from "next/link";

export default function RecommendationsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Recommended Iftar Meals</h1>
        <p className="text-gray-600 mb-6">
          This page will show AI-generated meal suggestions.
        </p>

        <div className="space-y-4 mb-6">
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-xl font-semibold">Meal Option 1</h2>
            <p className="text-gray-600">Example meal description.</p>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-xl font-semibold">Meal Option 2</h2>
            <p className="text-gray-600">Example meal description.</p>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-xl font-semibold">Meal Option 3</h2>
            <p className="text-gray-600">Example meal description.</p>
          </div>
        </div>

        <Link
          href="/recipe"
          className="inline-block rounded-xl bg-black px-5 py-3 text-white"
        >
          View Recipe
        </Link>
      </div>
    </main>
  );
}