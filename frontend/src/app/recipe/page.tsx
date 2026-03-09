export default function RecipePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Recipe Details</h1>
        <p className="text-gray-600 mb-6">
          This page will show the selected recipe, ingredients, and cooking steps.
        </p>

        <div className="rounded-xl border p-6">
          <h2 className="text-xl font-semibold mb-3">Sample Recipe</h2>
          <p className="text-gray-700 mb-4">
            Recipe details will appear here.
          </p>

          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Ingredient 1</li>
            <li>Ingredient 2</li>
            <li>Ingredient 3</li>
          </ul>
        </div>
      </div>
    </main>
  );
}