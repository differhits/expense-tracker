function CategoryFilter({
  category,
  setCategory,
}) {
  return (
    <select
      value={category}
      onChange={(e) =>
        setCategory(e.target.value)
      }
    >
      <option value="All">
        All Categories
      </option>

      <option value="Food">
        Food
      </option>

      <option value="Travel">
        Travel
      </option>

      <option value="Shopping">
        Shopping
      </option>

      <option value="Education">
        Education
      </option>

      <option value="Others">
        Others
      </option>
    </select>
  );
}

export default CategoryFilter;