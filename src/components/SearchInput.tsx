interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export function SearchInput({
  value,
  onChange,
  onClear,
}: SearchInputProps) {
  return (
    <div className="relative w-full sm:w-80">
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded px-3 py-2 pr-10"
      />

      {value && (
        <button
          onClick={onClear}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
        >
          ✕
        </button>
      )}
    </div>
  );
}
