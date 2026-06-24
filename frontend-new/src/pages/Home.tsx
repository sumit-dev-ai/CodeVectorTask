import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";
import { getCategories } from "../api/categoryApi";

import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";

import type { Product } from "../types/product.type";
import type { Category } from "../types/category.type";

const Home = () => {
  const [products, setProducts] =
    useState<Product[]>([]);

  const [categories, setCategories] =
    useState<Category[]>([]);

  const [selectedCategory, setSelectedCategory] =
    useState<number | undefined>();

  const [currentCursor, setCurrentCursor] =
    useState<string | null>(null);

  const [cursorHistory, setCursorHistory] =
    useState<(string | null)[]>([]);

  const [nextCursor, setNextCursor] =
    useState<string | null>(null);

  const [snapshot, setSnapshot] =
    useState<string | null>(null);

  const [hasMore, setHasMore] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const fetchCategories = async () => {
    try {
      const data =
        await getCategories();

      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchProducts = async (
    cursor?: string,
    customSnapshot?: string
  ) => {
    try {
      setLoading(true);

      const response =
        await getProducts({
          cursor,
          snapshot: customSnapshot,
          category: selectedCategory,
        });

      setProducts(response.data);
      setNextCursor(response.nextCursor);
      setHasMore(response.hasMore);

      if (!customSnapshot) {
        setSnapshot(response.snapshot);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    if (!nextCursor) return;

    setCursorHistory((prev) => [
      ...prev,
      currentCursor,
    ]);

    setCurrentCursor(nextCursor);

    await fetchProducts(
      nextCursor,
      snapshot ?? undefined
    );
  };

  const handlePrevious = async () => {
    const history = [...cursorHistory];

    const previousCursor =
      history.pop() ?? null;

    setCursorHistory(history);

    setCurrentCursor(previousCursor);

    await fetchProducts(
      previousCursor ?? undefined,
      snapshot ?? undefined
    );
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const resetAndFetch = async () => {
      setCurrentCursor(null);
      setCursorHistory([]);
      setSnapshot(null);

      try {
        setLoading(true);

        const response =
          await getProducts({
            category:
              selectedCategory,
          });

        setProducts(response.data);
        setNextCursor(
          response.nextCursor
        );
        setHasMore(response.hasMore);
        setSnapshot(
          response.snapshot
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    resetAndFetch();
  }, [selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Product Browser
      </h1>

      <div className="mb-6">
        <CategoryFilter
          categories={categories}
          value={
            selectedCategory?.toString() ??
            ""
          }
          onChange={(value) =>
            setSelectedCategory(
              value
                ? Number(value)
                : undefined
            )
          }
        />
      </div>

      <div className="mb-4 text-sm text-gray-600">
        Products Loaded:
        {" "}
        {products.length}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={
                handlePrevious
              }
              disabled={
                cursorHistory.length ===
                0
              }
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={!hasMore}
              className="px-4 py-2 bg-black text-white rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Home;