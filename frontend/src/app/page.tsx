import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Iftar Maker
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Discover what to cook for iftar using the ingredients you already have.
        </p>

        <Link
          href="/ingredients"
          className="inline-block rounded-xl bg-black px-6 py-3 text-white font-medium hover:opacity-90 transition"
        >
          Start
        </Link>
      </div>
    </main>
  );
}