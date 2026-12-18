import { useEffect, useState } from "react";
import SearchBar from "../Components/SearchBar";
import CategoryFilter from "../Components/CategoryFilter";
import MealCard from "../Components/MealCard";

const API = "https://www.themealdb.com/api/json/v1/1";

function Home() {
  const [query, setQuery] = useState("chicken");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/categories.php`)
      .then((res) => res.json())
      .then((data) => setCategories(data.categories || []))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const url = category
          ? `${API}/filter.php?c=${category}`
          : `${API}/search.php?s=${query}`;

        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch meals");

        const data = await res.json();
        setMeals(data.meals || []);
        setLoading(false);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Something went wrong. Please try again.");
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, category]);

  const handleSearch = (value) => {
    setCategory("");
    setQuery(value);
  };

  const handleCategory = (name) => {
    setQuery("");
    setCategory(name);
  };

  const title = category
    ? `${category} recipes`
    : query
      ? `Results for “${query}”`
      : "All recipes";

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <span className="badge">Fresh recipes daily</span>
          <h1>
            Find your next <span>favorite meal</span>
          </h1>
          <p>Search thousands of recipes from cuisines around the world.</p>
          <SearchBar value={query} onChange={handleSearch} />
        </div>
      </header>

      <CategoryFilter
        categories={categories}
        selected={category}
        onSelect={handleCategory}
      />

      <main className="content">
        {!loading && !error && meals.length > 0 && (
          <div className="section-head">
            <h2>{title}</h2>
            <span>{meals.length} meals</span>
          </div>
        )}

        {loading && (
          <div className="grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="card skeleton" />
            ))}
          </div>
        )}

        {error && <p className="message error">{error}</p>}

        {!loading && !error && meals.length === 0 && (
          <div className="message">
            <div className="emoji">🍳</div>
            <p>No meals found. Try another search.</p>
          </div>
        )}

        {!loading && (
          <div className="grid">
            {meals.map((meal) => (
              <MealCard key={meal.idMeal} meal={meal} category={category} />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">Built with React · Data from TheMealDB</footer>
    </div>
  );
}

export default Home;
