import Link from "next/link";
const mockRecipe = {
  title: "Chicken Shawarma Bowl",
  description:
    "A quick Lebanese-style chicken bowl served with garlic yogurt sauce and a fresh side salad.",
  servings: 4,
  prepTime: 25,
  difficulty: "Beginner",
  ingredients: [
    "500g chicken breast",
    "2 cups cooked rice",
    "1 cup yogurt",
    "3 cloves garlic",
    "1 cucumber",
    "1 tomato",
    "1 tbsp olive oil",
    "1 tsp paprika",
    "Salt and pepper to taste",
  ],
  steps: [
    "Slice the chicken breast into thin strips.",
    "In a bowl, mix yogurt, crushed garlic, paprika, salt, and pepper.",
    "Marinate the chicken in part of the yogurt mixture for 10 minutes.",
    "Heat olive oil in a pan and cook the chicken until fully done and lightly browned.",
    "Dice the cucumber and tomato to prepare a simple fresh side salad.",
    "Serve the chicken over warm rice and drizzle the remaining garlic yogurt sauce on top.",
    "Add the side salad and serve immediately.",
  ],
  substitutions: [
    "You can replace cucumber with lettuce.",
    "You can use turkey instead of chicken.",
  ],
  tips: [
    "For extra flavor, marinate the chicken longer if time allows.",
    "Serve with pita bread if available.",
  ],
};

export default function RecipePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          {mockRecipe.title}
        </h1>
        <p className="text-lg text-gray-600 mb-6">{mockRecipe.description}</p>

        <div className="grid gap-4 sm:grid-cols-3 mb-8">
          <div className="rounded-xl border bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Servings</p>
            <p className="text-lg font-semibold">{mockRecipe.servings}</p>
          </div>

          <div className="rounded-xl border bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Prep Time</p>
            <p className="text-lg font-semibold">{mockRecipe.prepTime} min</p>
          </div>

          <div className="rounded-xl border bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Difficulty</p>
            <p className="text-lg font-semibold">{mockRecipe.difficulty}</p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <section className="rounded-2xl border p-6">
            <h2 className="text-2xl font-semibold mb-4">Ingredients</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-800">
              {mockRecipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border p-6">
            <h2 className="text-2xl font-semibold mb-4">Cooking Steps</h2>
            <ol className="list-decimal pl-5 space-y-3 text-gray-800">
              {mockRecipe.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </section>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mt-8">
          <section className="rounded-2xl border bg-gray-50 p-6">
            <h2 className="text-xl font-semibold mb-3">Substitutions</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-800">
              {mockRecipe.substitutions.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border bg-gray-50 p-6">
            <h2 className="text-xl font-semibold mb-3">Tips</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-800">
              {mockRecipe.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-8">
        <Link
  href="/recommendations"
  className="inline-block rounded-xl border px-5 py-3 text-gray-800"
>
  Back
</Link>
        </div>
      </div>
    </main>
  );
}