import type { Product } from "../types/product.type";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({
  product,
}: ProductCardProps) => {
  return (
    <div className="border rounded-lg p-4 shadow bg-gray-100">
      <h2 className="font-semibold">
        {product.name}
      </h2>

      <p className="mt-2">
        ₹{product.price}
      </p>

      <p className="text-gray-500">
        {product.category_name}
      </p>
    </div>
  );
};

export default ProductCard;