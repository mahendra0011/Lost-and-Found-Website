import { Link } from "react-router-dom";
import "./ItemCard.css";

export default function ItemCard({ item }) {
  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <Link to={`/items/${item._id}`} className="item-card card">
      <div className="item-image-wrap">
        {item.image ? (
          <img src={`http://localhost:5000${item.image}`} alt={item.title} className="item-image" />
        ) : (
          <div className="item-image-placeholder">
            {item.category === "Electronics" ? "💻"
              : item.category === "Wallet/Purse" ? "👜"
              : item.category === "Keys" ? "🔑"
              : item.category === "Documents" ? "📄"
              : item.category === "Pet" ? "🐾"
              : "📦"}
          </div>
        )}
        <span className={`badge badge-${item.type} item-type-badge`}>
          {item.type === "lost" ? "Lost" : "Found"}
        </span>
      </div>

      <div className="item-body">
        <div className="item-header">
          <span className="item-category">{item.category}</span>
          <span className={`badge badge-${item.status}`}>{item.status}</span>
        </div>
        <h3 className="item-title">{item.title}</h3>
        <p className="item-desc">{item.description}</p>

        <div className="item-meta">
          <span className="meta-item">📍 {item.location}</span>
          <span className="meta-item">📅 {formatDate(item.date)}</span>
        </div>

        <div className="item-footer">
          <span className="item-poster">By {item.postedBy?.name || "Unknown"}</span>
          <span className="item-contact">📞 {item.contact}</span>
        </div>
      </div>
    </Link>
  );
}
