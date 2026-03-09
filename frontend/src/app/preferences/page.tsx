"use client";

import { useState } from "react";
import Link from "next/link";

export default function PreferencesPage() {
  const [cuisine, setCuisine] = useState("Lebanese");
  const [timeLimit, setTimeLimit] = useState("30");
  const [difficulty, setDifficulty] = useState("Beginner");

  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Preferences</h1>
        <p className="text-gray-600 mb-6">
          Choose the style of meal you want for iftar.
        </p>

        <div className="rounded-xl border p-6 space-y-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Cuisine
            </label>
            <select
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            >
              <option>Lebanese</option>
              <option>Italian</option>
              <option>French</option>
              <option>Turkish</option>
              <option>Mediterranean</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Cooking Time
            </label>
            <select
              value={timeLimit}
              onChange={(e) => setTimeLimit(e.target.value)}
              className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">60 minutes</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
            </select>
          </div>
        </div>

        <div className="rounded-xl bg-gray-50 border p-4 mb-6">
          <h2 className="text-lg font-semibold mb-2">Current Selection</h2>
          <p className="text-gray-700">Cuisine: {cuisine}</p>
          <p className="text-gray-700">Cooking Time: {timeLimit} minutes</p>
          <p className="text-gray-700">Difficulty: {difficulty}</p>
        </div>

        <div className="flex justify-between">
          <Link
            href="/ingredients"
            className="inline-block rounded-xl border px-5 py-3 text-gray-800"
          >
            Back
          </Link>

          <Link
            href="/recommendations"
            className="inline-block rounded-xl bg-black px-5 py-3 text-white"
          >
            Generate Meals
          </Link>
        </div>
      </div>
    </main>
  );
}