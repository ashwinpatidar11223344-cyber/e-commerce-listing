"use client";
import React from "react";
import { SearchInput } from "@/components/SearchInput";
import RatingFilter from "@/components/RatingFilter";
import PriceRangeFilter from "@/components/PriceRangeFilter";

interface Props {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  categories: string[];
  sort: "asc" | "desc" | "";
  setSort: (value: "asc" | "desc" | "") => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  minRating: number;
  setMinRating: (value: number) => void;
  onClear: () => void;
  minPrice: number;
  maxPrice: number;
}

export const FiltersBar: React.FC<Props> = ({
  search,
  setSearch,
  category,
  setCategory,
  categories,
  sort,
  setSort,
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  onClear,
  minPrice,
  maxPrice,
}) => {
  return (
    <div className="flex flex-wrap gap-4 mb-6 items-center">
      <SearchInput value={search} onChange={setSearch} onClear={() => setSearch("")} />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border rounded px-3 py-2 text-sm sm:text-sm md:text-base w-full sm:w-auto"
      >
        <option value="all">All Categories</option>
        {categories?.map((c) => (
          <option key={c} value={c} className="text-sm sm:text-sm md:text-base">
            {c}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value as "asc" | "desc" | "")}
        className="border rounded px-3 py-2 text-sm sm:text-base md:text-base w-full sm:w-auto"
      >
        <option value="">No Sort</option>
        <option value="asc">Oldest First</option>
        <option value="desc">Newest First</option>
      </select>

      <PriceRangeFilter min={minPrice} max={maxPrice} value={priceRange} onChange={setPriceRange} />

      <RatingFilter value={minRating} onChange={setMinRating} />

      <button
        onClick={onClear}
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
      >
        Clear Filters
      </button>
    </div>
  );
};
