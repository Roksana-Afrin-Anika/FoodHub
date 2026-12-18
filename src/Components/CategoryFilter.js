function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="categories">
      <button
        className={`chip ${selected === "" ? "active" : ""}`}
        onClick={() => onSelect("")}
      >
        All
      </button>
      {categories.map((c) => (
        <button
          key={c.idCategory}
          className={`chip ${selected === c.strCategory ? "active" : ""}`}
          onClick={() => onSelect(c.strCategory)}
        >
          {c.strCategory}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
