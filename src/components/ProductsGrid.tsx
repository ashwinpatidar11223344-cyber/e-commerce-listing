import ProductCardSkeleton from "@/components/ProductCardSkeleton";
import { useMemo } from "react";
import ProductCard from "./ProductCard";
import { Product } from "@/lib/types";
import { Pagination as AntPagination } from "antd";

interface Props {
  products: Product[];      
  page: number;
  setPage: (page: number) => void;
  limit: number;
  setLimit: (limit: number) => void;
  loading?: boolean;
}

export const ProductsGrid: React.FC<Props> = ({
  products,
  page,
  setPage,
  limit,
  setLimit,
  loading = false,
}) => {
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * limit;
    return products?.slice(start, start + limit);
  }, [products, page, limit]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <>
      {paginatedProducts.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">
          No products found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

     
      {products.length > 0 && (
        <div className="flex justify-center mt-10 overflow-x-auto">
          <AntPagination
            current={page}
            total={products.length}   // ✅ FIX
            pageSize={limit}
            onChange={(newPage) => setPage(newPage)}
            showSizeChanger
            pageSizeOptions={[10, 20]}
            onShowSizeChange={(_, newSize) => {
              setLimit(newSize);
              setPage(1);
            }}
            showTotal={(total, range) =>
              `${range[0]}–${range[1]} of ${total} products`
            }
            responsive
          />
        </div>
      )}
    </>
  );
};
