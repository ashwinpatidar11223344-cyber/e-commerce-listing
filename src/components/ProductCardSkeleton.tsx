import React from "react";

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="border p-4 rounded shadow animate-pulse">
      <div className="bg-gray-200 h-40 w-full mb-4 rounded"></div>
      <div className="h-4 bg-gray-200 rounded mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/3 mt-2"></div>
    </div>
  );
};

export default ProductCardSkeleton;
