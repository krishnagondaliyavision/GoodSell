type Props = {
  value : string;
  onChange: (value: string) => void;
};


export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search products"
      />
      {value && (
        <button
          type="button"
          className="clear-search-btn"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
        </button>
      )}
    </div>
  );
}