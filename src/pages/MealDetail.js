import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart, getPrice } from "../context/CartContext";

const API = "https://www.themealdb.com/api/json/v1/1";

function MealDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError("");

    fetch(`${API}/lookup.php?i=${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => setMeal(data.meals ? data.meals[0] : null))
      .catch(() => setError("Could not load this recipe. Please try again."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    addItem(meal);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading)
    return (
      <div className="detail">
        <div className="skeleton-detail" />
      </div>
    );
  if (error) return <p className="message error">{error}</p>;
  if (!meal) return <p className="message">Recipe not found.</p>;

  // TheMealDB stores ingredients as strIngredient1..20
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      ingredients.push({ name: name.trim(), measure: (measure || "").trim() });
    }
  }

  const steps = meal.strInstructions
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="detail">
      <Link to="/" className="back">
        ← Back to recipes
      </Link>

      <div className="detail-top">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <div className="detail-info">
          <div className="detail-tags">
            <span className="tag-static">{meal.strCategory}</span>
            <span className="tag-static">{meal.strArea}</span>
          </div>
          <h1>{meal.strMeal}</h1>
          <p className="muted">
            {ingredients.length} ingredients · {steps.length} steps
          </p>
          {meal.strYoutube && (
            <a
              className="btn"
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
            >
              ▶ Watch on YouTube
            </a>
          )}

          <div className="buy-row">
            <span className="price">${getPrice(meal.idMeal).toFixed(2)}</span>
            <button className="btn btn-cart" onClick={handleAdd}>
              {added ? "✓ Added" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>

      <div className="detail-grid">
        <section className="panel">
          <h2>Ingredients</h2>
          <ul className="ingredients">
            {ingredients.map((item, i) => (
              <li key={i}>
                <span>{item.name}</span>
                <span className="measure">{item.measure}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel">
          <h2>Instructions</h2>
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

export default MealDetail;
