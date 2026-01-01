import Image from "next/image";
import { Product } from "@/lib/types";
import React from "react";

interface Props {
  product: Product;
}

const ProductCard = React.memo(({ product }: Props) => {
  return (
    <div className="flex flex-col h-full rounded-lg p-4 shadow-[0_4px_12px_rgba(0,0,0,0.25)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.35)] transition">
      <div className="relative h-40 w-full">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain"
        />
      </div>

      <div className="flex-1">
        <h3 className="mt-3 font-medium line-clamp-2">{product.title}</h3>

        <p className="text-sm text-gray-500 capitalize">{product.category}</p>

        <div className="flex justify-between items-center mt-2">
          <span className="font-semibold">${product.price}</span>
          <span className="text-sm">
            ⭐ {product.rating.rate} ({product.rating.count})
          </span>
        </div>
      </div>

      <button className="mt-auto h-10 w-full bg-black text-white rounded">
        View Details
      </button>
    </div>
  );
});

ProductCard.displayName = "ProductCard";
export default ProductCard;
