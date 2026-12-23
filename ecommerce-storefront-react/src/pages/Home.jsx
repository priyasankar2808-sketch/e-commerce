import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

const API = "https://fakestoreapi.com";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        fetch(`${API}/products`),
        fetch(`${API}/products/categories`)
      ]);
      if (!productResponse.ok || !categoryResponse.ok) throw new Error("Could not load products. Please check your internet connection.");
      const [productData, categoryData] = await Promise.all([
        productResponse.json(), categoryResponse.json()
      ]);
      setProducts(productData);
      setCategories(categoryData);
    } catch (err) {
      setError(err.message || "Unable to fetch store data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(search.trim().toLowerCase())
    );
    if (category !== "all") result = result.filter((product) => product.category === category);
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <section>
      <div className="hero">
        <div>
          <p className="eyebrow">EVERYDAY FINDS, EASY SHOPPING</p>
          <h1>Find something <span>you’ll love.</span></h1>
          <p className="hero-copy">Explore our collection, discover your favorites, and add them to your cart.</p>
        </div>
        <div className="hero-art" aria-hidden="true"><span>✦</span><div className="art-card">Your next<br />favorite thing.</div></div>
      </div>

      <div className="section-heading">
        <div><p className="eyebrow">THE COLLECTION</p><h2>Shop products</h2></div>
        <span className="result-count">{products.length ? `${visibleProducts.length} products` : ""}</span>
      </div>

      <div className="toolbar">
        <label className="search-field"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products…" aria-label="Search products by title" /></label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
          <option value="all">All categories</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by price">
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>

      {loading && <Loading />}
      {!loading && error && <ErrorMessage message={error} onRetry={fetchProducts} />}
      {!loading && !error && visibleProducts.length === 0 && <div className="status-box">No products found. Try another search or category.</div>}
      {!loading && !error && visibleProducts.length > 0 && (
        <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      )}
    </section>
  );
}