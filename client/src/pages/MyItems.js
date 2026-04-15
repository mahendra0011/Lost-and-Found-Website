import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import "./MyItems.css";

export default function MyItems() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    axios.get("/api/items/user/my-items")
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    await axios.delete(`/api/items/${id}`);
    setItems((prev) => prev.filter((i) => i._id !== id));
  };

  const handleStatus = async (id, status) => {
    const res = await axios.put(`/api/items/${id}/status`, { status });
    setItems((prev) => prev.map((i) => (i._id === id ? { ...i, status: res.data.status } : i)));
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  if (loading) return <div className="spinner" style={{ marginTop: 120 }} />;

  return (
    <div className="my-items-page">
      <div className="container">
        <div className="my-items-header fade-up">
          <div>
            <h1>My Posts</h1>
            <p>{items.length} item{items.length !== 1 ? "s" : ""} posted by you</p>
          </div>
          <Link to="/post" className="btn btn-primary">+ Post New Item</Link>
        </div>

        {items.length === 0 ? (
          <div className="empty-state fade-up">
            <span className="empty-icon">📋</span>
            <h3>No posts yet</h3>
            <p>Start by posting a lost or found item</p>
            <Link to="/post" className="btn btn-primary" style={{ marginTop: 16 }}>Post an Item</Link>
          </div>
        ) : (
          <div className="my-items-list fade-up">
            {items.map((item) => (
              <div key={item._id} className="my-item-row card">
                <div className="my-item-image">
                  {item.image ? (
                    <img src={`http://localhost:5000${item.image}`} alt={item.title} />
                  ) : (
                    <span className="my-item-emoji">
                      {item.category === "Electronics" ? "💻"
                        : item.category === "Wallet/Purse" ? "👜"
                        : item.category === "Keys" ? "🔑"
                        : item.category === "Documents" ? "📄"
                        : item.category === "Pet" ? "🐾"
                        : "📦"}
                    </span>
                  )}
                </div>

                <div className="my-item-info">
                  <div className="my-item-top">
                    <span className={`badge badge-${item.type}`}>{item.type}</span>
                    <span className={`badge badge-${item.status}`}>{item.status}</span>
                    <span className="my-item-cat">{item.category}</span>
                  </div>
                  <Link to={`/items/${item._id}`} className="my-item-title">{item.title}</Link>
                  <div className="my-item-meta">
                    <span>📍 {item.location}</span>
                    <span>📅 {formatDate(item.date)}</span>
                    <span>📞 {item.contact}</span>
                  </div>
                </div>

                <div className="my-item-actions">
                  <div className="status-row">
                    {["open", "claimed", "resolved"].map((s) => (
                      <button
                        key={s}
                        onClick={() => handleStatus(item._id, s)}
                        className={`status-pill ${item.status === s ? "active" : ""}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="btn btn-danger delete-mini"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
