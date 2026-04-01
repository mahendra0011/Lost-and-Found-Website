import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./PostItem.css";

const CATEGORIES = ["Electronics", "Wallet/Purse", "Keys", "Documents", "Clothing", "Jewelry", "Bag", "Pet", "Other"];

export default function PostItem() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Electronics",
    type: "lost",
    location: "",
    date: new Date().toISOString().split("T")[0],
    contact: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files[0]) {
      setForm((f) => ({ ...f, image: files[0] }));
      setImagePreview(URL.createObjectURL(files[0]));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v) data.append(k, v); });
      await axios.post("/api/items", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to post item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-page">
      <div className="container">
        <div className="post-header fade-up">
          <h1>Post an Item</h1>
          <p>Fill in the details below to report a lost or found item</p>
        </div>

        <form className="post-form card fade-up" onSubmit={handleSubmit}>
          {/* Type Selector */}
          <div className="type-selector">
            {["lost", "found"].map((t) => (
              <label key={t} className={`type-option type-${t} ${form.type === t ? "selected" : ""}`}>
                <input type="radio" name="type" value={t} checked={form.type === t} onChange={handleChange} />
                <span className="type-icon">{t === "lost" ? "😟" : "😊"}</span>
                <span className="type-label">I {t === "lost" ? "Lost" : "Found"} Something</span>
                <span className="type-desc">{t === "lost" ? "Report a lost item" : "Report a found item"}</span>
              </label>
            ))}
          </div>

          <div className="form-grid">
            <div className="form-group span-2">
              <label>Item Title *</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="e.g., Black Leather Wallet" required />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={form.category} onChange={handleChange} required>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Date *</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} required />
            </div>

            <div className="form-group span-2">
              <label>Location *</label>
              <input name="location" value={form.location} onChange={handleChange} placeholder="e.g., Jabalpur Railway Station, Platform 2" required />
            </div>

            <div className="form-group span-2">
              <label>Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe the item in detail — color, brand, any distinguishing features..." rows={4} required />
            </div>

            <div className="form-group">
              <label>Contact Number *</label>
              <input name="contact" value={form.contact} onChange={handleChange} placeholder="Your phone number" required />
            </div>

            <div className="form-group">
              <label>Upload Image</label>
              <div className="image-upload">
                <input type="file" name="image" accept="image/*" onChange={handleChange} id="img-upload" className="file-input" />
                <label htmlFor="img-upload" className="file-label">
                  {imagePreview ? (
                    <img src={imagePreview} alt="preview" className="img-preview" />
                  ) : (
                    <>
                      <span className="upload-icon">📷</span>
                      <span>Click to upload image</span>
                      <span className="upload-hint">PNG, JPG up to 5MB</span>
                    </>
                  )}
                </label>
              </div>
            </div>
          </div>

          {error && <p className="form-error">⚠️ {error}</p>}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => navigate("/")}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Posting..." : `Post ${form.type === "lost" ? "Lost" : "Found"} Item`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
