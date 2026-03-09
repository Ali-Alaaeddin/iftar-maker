import Link from "next/link";

const mockRecommendations = [
  {
    id: 1,
    title: "Chicken Shawarma Bowl",
    description:
      "A quick Lebanese-style chicken bowl served with garlic yogurt sauce.",
    prepTime: 25,
    difficulty: "Beginner",
    mainDish: "Chicken Shawarma Bowl",
    sides: ["Cucumber Yogurt Salad"],
  },
  {
    id: 2,
    title: "Chicken Kabsa",
    description:
      "A spiced rice and chicken dish with a fresh yogurt side.",
    prepTime: 45,
    difficulty: "Intermediate",
    mainDish: "Chicken Kabsa",
    sides: ["Yogurt Salad"],
  },
  {
    id: 3,
    title: "Creamy Garlic Chicken Pasta",
    description:
      "An easy Italian-inspired iftar meal with a light tomato side salad.",
    prepTime: 30,
    difficulty: "Beginner",
    mainDish: "Creamy Garlic Chicken Pasta",
    sides: ["Tomato Side Salad"],
  },
];

export default function RecommendationsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Recommended Iftar Meals</h1>
        <p className="text-gray-600 mb-8">
          Based on your ingredients and preferences, here are some suggested meal ideas.
        </p>

        <div className="space-y-5">
          {mockRecommendations.map((meal) => (
            <div
              key={meal.id}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    {meal.title}
                  </h2>
                  <p className="text-gray-600 mt-2">{meal.description}</p>
                </div>

                <div className="shrink-0 rounded-xl bg-gray-100 px-4 py-2 text-sm text-gray-700">
                  {meal.prepTime} min
                </div>
              </div>

              <div className="space-y-2 mb-5">
                <p className="text-gray-800">
                  <span className="font-semibold">Difficulty:</span> {meal.difficulty}
                </p>
                <p className="text-gray-800">
                  <span className="font-semibold">Main Dish:</span> {meal.mainDish}
                </p>
                <p className="text-gray-800">
                  <span className="font-semibold">Sides:</span> {meal.sides.join(", ")}
                </p>
              </div>

              <Link
                href="/recipe"
                className="inline-block rounded-xl bg-black px-5 py-3 text-white font-medium hover:opacity-90 transition"
              >
                View Recipe
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/preferences"
            className="inline-block rounded-xl border px-5 py-3 text-gray-800"
          >
            Back
          </Link>
        </div>
      </div>
    </main>
  );
}