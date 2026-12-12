import React, { useState, useEffect } from "react";
import Modal from "../../common/Modal";
import { useApp } from "../../../context/AppContext";
import { sanitizeText, sanitizePrice, sanitizeImageUrl } from "../../../utils/security";
import { processDishImageUpload } from "../../../utils/imageUpload";
import DishImage from "../../common/DishImage";
import { Upload, Trash2 } from "lucide-react";

export default function MenuItemModal({
  isOpen,
  onClose,
  restaurantId,
  categories = [],
  item = null
}) {
  const { addMenuItem, updateMenuItem } = useApp();

  const isEditing = Boolean(item);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    dietary: "veg",
    description: "",
    image: "",
    available: true,
    featured: false
  });
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    setUploadError("");
    if (item) {
      setFormData({
        name: item.name || "",
        category: item.category || (categories[0] || "Main Course"),
        price: item.price !== undefined ? item.price : "",
        dietary: item.dietary || "veg",
        description: item.description || "",
        image: item.image || "",
        available: item.available !== undefined ? item.available : true,
        featured: Boolean(item.featured)
      });
    } else {
      setFormData({
        name: "",
        category: categories[0] || "Main Course",
        price: "",
        dietary: "veg",
        description: "",
        image: "",
        available: true,
        featured: false
      });
    }
  }, [item, categories, isOpen]);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadError("");
    setIsUploading(true);
    const result = await processDishImageUpload(file, { maxWidth: 500, maxHeight: 500, quality: 0.8 });
    setIsUploading(false);
    if (!result.ok) {
      setUploadError(result.error || "Image upload failed.");
      return;
    }
    setFormData((prev) => ({ ...prev, image: result.dataUrl }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = sanitizeText(formData.name, 120);
    const validPrice = sanitizePrice(formData.price);
    if (!cleanName || validPrice === null) return;

    const cleanImage = formData.image.trim() ? sanitizeImageUrl(formData.image) : "";
    if (formData.image.trim() && !cleanImage) {
      setUploadError("Please enter a valid HTTP(S) image URL or upload a PNG/JPG/WebP image.");
      return;
    }

    const sanitizedData = {
      ...formData,
      name: cleanName,
      price: validPrice,
      description: sanitizeText(formData.description, 500),
      image: cleanImage
    };

    if (isEditing) {
      updateMenuItem(restaurantId, item.id, sanitizedData);
    } else {
      addMenuItem(restaurantId, sanitizedData);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Edit Menu Dish" : "Add New Dish"}
      subtitle="Configure item pricing, dietary tags and availability"
      maxWidth="580px"
    >
      <form onSubmit={handleSubmit} className="menu-item-form">
        <label className="form-field-full">
          <span className="field-label">Dish / Item Name *</span>
          <input
            required
            type="text"
            placeholder="e.g. Truffle Mushroom Risotto"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </label>

        <div className="form-field-row">
          <label>
            <span className="field-label">Category *</span>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
              {categories.length === 0 && <option value="General">General</option>}
            </select>
          </label>

          <label>
            <span className="field-label">Price (₹ INR) *</span>
            <input
              required
              type="number"
              min="0"
              step="1"
              placeholder="250"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </label>
        </div>

        <div className="form-field-row">
          <label>
            <span className="field-label">Dietary Classification</span>
            <select
              value={formData.dietary}
              onChange={(e) => setFormData({ ...formData, dietary: e.target.value })}
            >
              <option value="veg">Pure Vegetarian (Green Dot)</option>
              <option value="non-veg">Non-Vegetarian (Red Dot)</option>
              <option value="vegan">Vegan / Plant-Based</option>
              <option value="egg">Contains Egg</option>
            </select>
          </label>

          <label>
            <span className="field-label">Availability Status</span>
            <select
              value={formData.available ? "yes" : "no"}
              onChange={(e) => setFormData({ ...formData, available: e.target.value === "yes" })}
            >
              <option value="yes">Available (In Stock)</option>
              <option value="no">Unavailable (Sold Out / Hidden)</option>
            </select>
          </label>
        </div>

        <div className="form-field-full">
          <span className="field-label">Dish Photo (Upload or URL)</span>
          <div className="admin-photo-picker-row">
            <div className="admin-photo-preview-box">
              <DishImage
                src={formData.image}
                alt={formData.name || "Dish preview"}
                category={formData.category}
              />
            </div>
            <div className="admin-photo-controls">
              <div className="admin-photo-buttons">
                <label className="btn btn-outline btn-xs" style={{ cursor: "pointer" }}>
                  <Upload size={13} />
                  <span>{isUploading ? "Optimizing..." : "Upload Photo"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={handleImageUpload}
                    style={{ display: "none" }}
                  />
                </label>
                {formData.image && (
                  <button
                    type="button"
                    className="btn btn-outline btn-xs"
                    onClick={() => {
                      setFormData({ ...formData, image: "" });
                      setUploadError("");
                    }}
                  >
                    <Trash2 size={13} />
                    <span>Remove</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder="Or paste HTTPS image URL..."
                value={formData.image.startsWith("data:") ? "" : formData.image}
                onChange={(e) => {
                  setUploadError("");
                  setFormData({ ...formData, image: e.target.value });
                }}
              />
              {uploadError && (
                <p className="field-error-text" role="alert">
                  {uploadError}
                </p>
              )}
            </div>
          </div>
        </div>

        <label className="form-field-full">
          <span className="field-label">Description & Ingredients</span>
          <textarea
            rows={2}
            placeholder="e.g. Slow-cooked arborio rice with wild shiitake, white wine reduction and shaved parmesan..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </label>

        <div className="form-checkbox-row">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            />
            <span>Mark as <strong>Chef's Featured / Bestseller</strong></span>
          </label>
        </div>

        <div className="modal-actions-bar">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditing ? "Save Dish Changes" : "Add Dish to Menu"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
