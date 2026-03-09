"use client";

import { useState } from "react";
import Link from "next/link";

export default function IngredientsPage() {
  const [ingredientInput, setIngredientInput] = useState("");
  const [ingredients, setIngredients] = useState<string[]>([]);

  const addIngredient = () => {
    const trimmed = ingredientInput.trim();

    if (!trimmed) return;
    if (ingredients.includes(trimmed.toLowerCase())) {
      setIngredientInput("");
      return;
    }

    setIngredients([...ingredients, trimmed.toLowerCase()]);
    setIngredientInput("");
  };

  const removeIngredient = (ingredientToRemove: string) => {
    setIngredients(
      ingredients.filter((ingredient) => ingredient !== ingredientToRemove)
    );
  };

  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Ingredients</h1>
        <p className="text-gray-600 mb-6">
          Enter the ingredients you currently have at home.
        </p>

        <div className="rounded-xl border p-6 mb-6 space-y-4">
          <div className="flex gap-3">
           <input
  type="text"
  value={ingredientInput}
  onChange={(e) => setIngredientInput(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addIngredient();
    }
  }}
  placeholder="e.g. chicken, rice, yogurt"
  className="flex-1 rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-black"
/>

            <button
              type="button"
              onClick={addIngredient}
              className="rounded-lg bg-black px-5 py-3 text-white font-medium hover:opacity-90"
            >
              Add
            </button>
          </div>

          {ingredients.length === 0 ? (
            <p className="text-sm text-gray-500">
              No ingredients added yet.
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {ingredients.map((ingredient) => (
                <div
                  key={ingredient}
                  className="flex items-center gap-2 rounded-full border px-4 py-2 bg-gray-50"
                >
                  <span className="text-sm font-medium text-gray-800">
                    {ingredient}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeIngredient(ingredient)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-between">
          <Link
            href="/"
            className="inline-block rounded-xl border px-5 py-3 text-gray-800"
          >
            Back
          </Link>

          <Link
            href="/preferences"
            className="inline-block rounded-xl bg-black px-5 py-3 text-white"
          >
            Next
          </Link>
        </div>
      </div>
    </main>
  );
}