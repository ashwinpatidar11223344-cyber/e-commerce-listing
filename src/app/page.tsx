"use client";
import { useState, useCallback, useMemo, useEffect } from "react";
import { useApi } from "@/hooks/useApi";
import { getProducts, getCategories, getProductsByCategory } from "@/lib/api";
import { Product } from "@/lib/types";
import { useDebounce } from "@/hooks/useDebounce";
import { FiltersBar } from "@/components/FiltersBar";
import { ProductsGrid } from "@/components/ProductsGrid";
import { ErrorMessage } from "@/components/ErrorMessage";
import { useSearchParams, useRouter } from "next/navigation";

export default function HomePage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [category, setCategory] = useState(
    searchParams.get("category") || "all"
  );
  const [sort, setSort] = useState<"asc" | "desc" | "">(
    (searchParams.get("sort") as "asc" | "desc") || ""
  );
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [limit, setLimit] = useState(Number(searchParams.get("limit")) || 10);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [priceRange, setPriceRange] = useState<[number, number]>([
    Number(searchParams.get("minPrice")) || 0,
    Number(searchParams.get("maxPrice")) || 1000,
  ]);
  const [minRating, setMinRating] = useState(
    Number(searchParams.get("minRating")) || 0
  );

  const debouncedSearch = useDebounce(search, 400);
  const { data: categories } = useApi<string[]>(getCategories);

  const fetchProducts = useCallback(() => {
    if (category === "all") return getProducts({ sort: sort || undefined });
    return getProductsByCategory(category);
  }, [category, sort]);

  const {
    data: products = [],
    loading,
    error,
  } = useApi<Product[]>(fetchProducts);

  const filteredProducts = useMemo(() => {
    let data = products;

    if (debouncedSearch) {
      data = data?.filter((p) =>
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    if (category !== "all") data = data?.filter((p) => p.category === category);

    data = data?.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );
    data = data?.filter((p) => p.rating.rate >= minRating);

    return data;
  }, [products, debouncedSearch, category, priceRange, minRating]);

  useEffect(() => {
    setPage(1);
  }, [category, sort, debouncedSearch, priceRange, minRating]);

  useEffect(() => {
    const params = new URLSearchParams();

    if (category !== "all") params.set("category", category);
    if (sort) params.set("sort", sort);
    if (page !== 1) params.set("page", page.toString());
    if (limit !== 10) params.set("limit", limit.toString());
    if (search) params.set("search", search);
    if (priceRange[0] !== 0) params.set("minPrice", priceRange[0].toString());
    if (priceRange[1] !== 1000)
      params.set("maxPrice", priceRange[1].toString());
    if (minRating !== 0) params.set("minRating", minRating.toString());

    router.replace(`?${params.toString()}`, { scroll: false });
  }, [category, sort, page, limit, search, priceRange, minRating, router]);

  const handleClearFilters = () => {
    setCategory("all");
    setSort("");
    setPage(1);
    setLimit(10);
    setSearch("");
    setPriceRange([0, 1000]);
    setMinRating(0);
  };

  if (error) {
    return <ErrorMessage message={error} onRetry={() => fetchProducts()} />;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto overflow-x-hidden">
      <FiltersBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories || []}
        sort={sort}
        setSort={setSort}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        minRating={minRating}
        setMinRating={setMinRating}
        onClear={handleClearFilters}
        minPrice={Math.min(...(products?.map((p) => p.price) || [0]))}
        maxPrice={Math.max(...(products?.map((p) => p.price) || [1000]))}
      />

      <ProductsGrid
        products={filteredProducts}
        page={page}
        setPage={setPage}
        limit={limit}
        setLimit={setLimit}
        loading={loading}
      />
    </div>
  );
}
