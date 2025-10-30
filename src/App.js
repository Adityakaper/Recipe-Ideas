import React, { useState } from "react";

export default function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecipes = async () => {
    if (!ingredient) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await res.json();
      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
        setError("No recipes found for that ingredient!");
      }
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchRecipeDetails = async (id) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    const data = await res.json();
    setSelectedMeal(data.meals[0]);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-4 text-teal-700">🍳 Recipe Ideas</h1>

      {/* Search Bar */}
      <div className="flex gap-2 mb-6 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter an ingredient (e.g., chicken)"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
        />
        <button
          onClick={fetchRecipes}
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700"
        >
          Search
        </button>
      </div>

      {/* Loading & Error */}
      {loading && <p className="text-gray-700">Loading recipes...</p>}
      {error && <p className="text-red-600 font-medium">{error}</p>}

      {/* Recipe Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full max-w-5xl">
        {recipes.map((meal) => (
          <div
            key={meal.idMeal}
            onClick={() => fetchRecipeDetails(meal.idMeal)}
            className="bg-white rounded-xl shadow hover:shadow-lg cursor-pointer overflow-hidden"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-40 object-cover"
            />
            <div className="p-3">
              <h3 className="font-semibold text-gray-800 text-center">
                {meal.strMeal}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Recipe Details */}
      {selectedMeal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
          onClick={() => setSelectedMeal(null)}
        >
          <div
            className="bg-white p-6 rounded-2xl max-w-lg w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMeal(null)}
              className="absolute top-2 right-3 text-gray-600 hover:text-red-600 text-lg"
            >
              ✕
            </button>
            <img
              src={selectedMeal.strMealThumb}
              alt={selectedMeal.strMeal}
              className="w-full h-56 object-cover rounded-xl mb-4"
            />
            <h2 className="text-2xl font-bold mb-2">{selectedMeal.strMeal}</h2>
            <p className="text-gray-700 mb-2">
              <b>Category:</b> {selectedMeal.strCategory}
            </p>
            <p className="text-gray-700 mb-2">
              <b>Area:</b> {selectedMeal.strArea}
            </p>
            <p className="text-gray-700 text-sm mb-3">
              {selectedMeal.strInstructions.slice(0, 200)}...
            </p>
            {selectedMeal.strYoutube && (
              <a
                href={selectedMeal.strYoutube}
                target="_blank"
                rel="noreferrer"
                className="text-teal-600 hover:underline font-medium"
              >
                ▶ Watch on YouTube
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
