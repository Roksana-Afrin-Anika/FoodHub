import { Link } from "react-router-dom";

function MealCard({ meal, category }) {
  const tag = meal.strCategory || category;

  return (
    <Link to={`/meal/${meal.idMeal}`} className="card-link">
      <article className="card">
        <div className="card-img">
          <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
          {tag && <span className="tag">{tag}</span>}
        </div>
        <div className="card-body">
          <h3>{meal.strMeal}</h3>
          {meal.strArea && <p className="area">📍 {meal.strArea} cuisine</p>}
        </div>
      </article>
    </Link>
  );
}

export default MealCard;
