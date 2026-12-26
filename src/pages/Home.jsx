import { useState } from "react";
import useFetch from "../useFetch";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const { data, loading, error } = useFetch("https://dummyjson.com/products?limit=100");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  if (loading) return <p className="status">Loading products…</p>;
  if (error) return <p className="status error">Could not load products: {error}. Please refresh.</p>;

  const { products } = data;
  const categories = [...new Set(products.map((p) => p.category))];

  const visible = products
    .filter((p) => category === "all" || p.category === category)
    .filter((p) => p.title.toLowerCase().includes(search.trim().toLowerCase()));

  const sorted = [...visible].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <>
      <section className="hero">
        <h1>Everything you need, in one kart.</h1>
        <p>Search, filter and shop {products.length} products.</p>
      </section>

      <form className="filters" onSubmit={(e) => e.preventDefault()}>
        <input
          type="search"
          placeholder="Search products"
          aria-label="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Sort: featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </form>

      {sorted.length === 0 ? (
        <p className="status">No products match. Try another search or category.</p>
      ) : (
        <div className="grid">
          {sorted.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </>
  );
}
