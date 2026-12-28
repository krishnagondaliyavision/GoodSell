type Props = {
  categories : string[];
  category : string;
  sortOrder : string;
  onCategoryChange: (filter: string) => void;
  onSortChange: (sort: string) => void;
};

export default function FilterSortBar({ categories, category, sortOrder, onCategoryChange, onSortChange }: Props) {
  return (
    <div className="filter-sort-bar">
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <select
        value={sortOrder}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort by Products"
      >
        <option value="">Sort by</option>
        <option value="name">Name</option>
        <option value="price">Price</option>
        <option value="price:asc">Price: Low to High</option>
        <option value="price:desc">Price: High to Low</option>
      </select>
    </div>
  );
}