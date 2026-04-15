import { useState, useEffect } from "react";
import axios from "axios";
import ItemCard from "../components/ItemCard";
import "./Home.css";

const CATEGORIES = ["all", "Electronics", "Wallet/Purse", "Keys", "Documents", "Clothing", "Jewelry", "Bag", "Pet", "Other"];

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ type: "lost", category: "all", search: "", status: "open" });

  useEffect(() => {
    fetchItems();
  }, [filters]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.type !== "all") params.type = filters.type;
      if (filters.category !== "all") params.category = filters.category;
      if (filters.search) params.search = filters.search;
      if (filters.status !== "all") params.status = filters.status;

      const res = await axios.get("/api/items", { params });
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const lostCount = items.filter((i) => i.type === "lost").length;
  const foundCount = items.filter((i) => i.type === "found").length;

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content fade-up">
          <h1 className="hero-title">
            Reuniting people<br />
            <span className="hero-accent">with what matters</span>
          </h1>
          <p className="hero-subtitle">
            Report lost items or help return found ones. Every item has a story — help write the ending.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">{lostCount}</span>
              <span className="stat-label">Lost Items</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">{foundCount}</span>
              <span className="stat-label">Found Items</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">{items.length}</span>
              <span className="stat-label">Total Posts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="filters-section">
        <div className="container">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by item name, description, or location..."
              value={filters.search}
              onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
              className="search-input"
            />
          </div>

          <div className="filter-row">
            <div className="filter-group">
              <span className="filter-label">Type</span>
              <div className="filter-tabs">
                {["all", "lost", "found"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilters((f) => ({ ...f, type: t }))}
                    className={`filter-tab ${filters.type === t ? "active" : ""} ${t !== "all" ? `tab-${t}` : ""}`}
                  >
                    {t === "lost" ? "Lost" : t === "found" ? "Found" : "All Items"}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-label">Status</span>
              <div className="filter-tabs">
                {["open", "all", "resolved"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setFilters((f) => ({ ...f, status: s }))}
                    className={`filter-tab ${filters.status === s ? "active" : ""}`}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-label">Category</span>
              <select
                value={filters.category}
                onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
                className="category-select"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c === "all" ? "All Categories" : c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Items Grid */}
      <section className="items-section">
        <div className="container">
          {loading ? (
            <div className="spinner" />
          ) : items.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📭</span>
              <h3>No items found</h3>
              <p>Try adjusting your filters or be the first to post!</p>
            </div>
          ) : (
            <>
              <p className="results-count">{items.length} item{items.length !== 1 ? "s" : ""} found</p>
              <div className="items-grid">
                {items.map((item) => (
                  <ItemCard key={item._id} item={item} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
