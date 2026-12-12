import { validateUploadFile } from "./security";

/**
 * Compresses an uploaded image file to WebP (with JPEG fallback) for fast mobile rendering
 * and compact storage.
 * @param {File} file
 * @param {{ maxWidth?: number, maxHeight?: number, quality?: number }} options
 * @returns {Promise<{ ok: boolean, dataUrl?: string, error?: string }>}
 */
export async function processDishImageUpload(file, options = {}) {
  const { maxWidth = 640, maxHeight = 640, quality = 0.82 } = options;

  const check = validateUploadFile(file, {
    maxSizeBytes: 5 * 1024 * 1024,
    allowedTypes: ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/avif"],
    allowedExtensions: [".jpg", ".jpeg", ".png", ".webp", ".avif"]
  });

  if (!check.valid) {
    return { ok: false, error: check.error };
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve({ ok: false, error: "Could not read selected image file." });
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve({ ok: false, error: "Selected file is not a valid image." });
      img.onload = () => {
        try {
          let targetW = img.width;
          let targetH = img.height;

          if (targetW > maxWidth || targetH > maxHeight) {
            const ratio = Math.min(maxWidth / targetW, maxHeight / targetH);
            targetW = Math.max(1, Math.round(targetW * ratio));
            targetH = Math.max(1, Math.round(targetH * ratio));
          }

          const canvas = document.createElement("canvas");
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, targetW, targetH);

          let dataUrl = canvas.toDataURL("image/webp", quality);
          if (!dataUrl.startsWith("data:image/webp")) {
            dataUrl = canvas.toDataURL("image/jpeg", quality);
          }

          resolve({ ok: true, dataUrl });
        } catch {
          resolve({ ok: false, error: "Image processing failed. Try another image." });
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
