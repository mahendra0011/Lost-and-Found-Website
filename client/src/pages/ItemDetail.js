import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import "./ItemDetail.css";

export default function ItemDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(false);

  useEffect(() => {
    axios.get(`/api/items/${id}`)
      .then((res) => setItem(res.data))
      .catch(() => navigate("/"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this post permanently?")) return;
    setDeleting(true);
    try {
      await axios.delete(`/api/items/${id}`);
      navigate("/");
    } catch { setDeleting(false); }
  };

  const handleStatusChange = async (status) => {
    setStatusUpdating(true);
    try {
      const res = await axios.put(`/api/items/${id}/status`, { status });
      setItem((prev) => ({ ...prev, status: res.data.status }));
    } finally { setStatusUpdating(false); }
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  if (loading) return <div className="spinner" style={{ marginTop: 120 }} />;
  if (!item) return null;

  const isOwner = user && item.postedBy?._id === user._id;

  return (
    <div className="detail-page">
      <div className="container">
        <Link to="/" className="back-link">← Back to listings</Link>

        <div className="detail-grid fade-up">
          {/* Image */}
          <div className="detail-image-wrap">
            {item.image ? (
              <img src={`http://localhost:5000${item.image}`} alt={item.title} className="detail-image" />
            ) : (
              <div className="detail-image-placeholder">
                {item.category === "Electronics" ? "💻"
                  : item.category === "Wallet/Purse" ? "👜"
                  : item.category === "Keys" ? "🔑"
                  : item.category === "Documents" ? "📄"
                  : item.category === "Pet" ? "🐾"
                  : "📦"}
              </div>
            )}
            <div className="detail-badges">
              <span className={`badge badge-${item.type}`}>
                {item.type === "lost" ? "🔴 Lost" : "🟢 Found"}
              </span>
              <span className={`badge badge-${item.status}`}>{item.status}</span>
            </div>
          </div>

          {/* Info */}
          <div className="detail-info">
            <div className="detail-category">{item.category}</div>
            <h1 className="detail-title">{item.title}</h1>

            <div className="detail-meta-list">
              <div className="detail-meta-item">
                <span className="meta-icon">📍</span>
                <div>
                  <span className="meta-label">Location</span>
                  <span className="meta-value">{item.location}</span>
                </div>
              </div>
              <div className="detail-meta-item">
                <span className="meta-icon">📅</span>
                <div>
                  <span className="meta-label">Date</span>
                  <span className="meta-value">{formatDate(item.date)}</span>
                </div>
              </div>
              <div className="detail-meta-item">
                <span className="meta-icon">👤</span>
                <div>
                  <span className="meta-label">Posted by</span>
                  <span className="meta-value">{item.postedBy?.name}</span>
                </div>
              </div>
            </div>

            <div className="detail-description">
              <h3>Description</h3>
              <p>{item.description}</p>
            </div>

            {/* Contact Card */}
            <div className="contact-card">
              <h3>📞 Contact Information</h3>
              <p className="contact-number">{item.contact}</p>
              {item.postedBy?.email && (
                <p className="contact-email">✉️ {item.postedBy.email}</p>
              )}
              <a href={`tel:${item.contact}`} className="btn btn-primary call-btn">
                Call Now
              </a>
              <a href={`https://wa.me/${item.contact.replace(/\D/g, "")}`}
                 target="_blank" rel="noreferrer"
                 className="btn btn-ghost whatsapp-btn">
                💬 WhatsApp
              </a>
            </div>

            {/* Owner Actions */}
            {isOwner && (
              <div className="owner-actions">
                <h3>Manage Post</h3>
                <div className="status-btns">
                  {["open", "claimed", "resolved"].map((s) => (
                    <button
                      key={s}
                      className={`btn status-btn ${item.status === s ? "active" : "btn-ghost"}`}
                      onClick={() => handleStatusChange(s)}
                      disabled={statusUpdating || item.status === s}
                    >
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </button>
                  ))}
                </div>
                <button
                  className="btn btn-danger delete-btn"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? "Deleting..." : "🗑 Delete Post"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
