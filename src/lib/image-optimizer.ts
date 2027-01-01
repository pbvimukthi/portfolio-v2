const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/avif",
]);

const MAX_INPUT_BYTES = 10 * 1024 * 1024; // 10 MB upload guard
const MAX_DIMENSION = 1600;
const WEBP_QUALITY = 0.84;

export interface OptimizedImageResult {
  repoPath: string;
  publicPath: string;
  name: string;
  folder: string;
  base64: string;
  previewUrl: string;
  originalBytes: number;
  optimizedBytes: number;
  width: number;
  height: number;
}

export function slugifyFilename(input: string): string {
  return (
    input
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "image"
  );
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const commaIdx = result.indexOf(",");
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error("Failed to read image bytes."));
    reader.readAsDataURL(blob);
  });
}

function loadImageBitmap(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Unable to decode image. Please select a valid image file."));
    };
    img.src = objectUrl;
  });
}

/**
 * Validates format/size, resizes oversized images, converts to WebP in-browser,
 * and produces a clean public/images/... path ready for atomic GitHub commit.
 */
export async function optimizeImageForUpload(
  file: File,
  folder: "root" | "projects" | "certifications" | "achievements",
  preferredSlug?: string,
  onProgress?: (percent: number) => void
): Promise<OptimizedImageResult> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error(
      "Unsupported file format. Please upload PNG, JPEG, WebP, or AVIF."
    );
  }

  if (file.size > MAX_INPUT_BYTES) {
    throw new Error("Image exceeds the 10 MB upload limit.");
  }

  onProgress?.(20);
  const img = await loadImageBitmap(file);
  onProgress?.(45);

  const scale = Math.min(
    1,
    MAX_DIMENSION / Math.max(img.naturalWidth || 1, img.naturalHeight || 1)
  );
  const targetWidth = Math.max(1, Math.round(img.naturalWidth * scale));
  const targetHeight = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Browser canvas unavailable for image optimization.");
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  onProgress?.(70);

  let outputBlob: Blob | null = await new Promise((resolve) =>
    canvas.toBlob((blob) => resolve(blob), "image/webp", WEBP_QUALITY)
  );

  // If already a smaller WebP at native dimensions, keep original
  if (
    file.type === "image/webp" &&
    scale === 1 &&
    (!outputBlob || file.size <= outputBlob.size)
  ) {
    outputBlob = file;
  }

  let ext = "webp";
  if (!outputBlob) {
    outputBlob = file;
    ext = file.name.split(".").pop()?.toLowerCase() || "png";
  }

  onProgress?.(88);
  const base64 = await blobToBase64(outputBlob);
  const previewUrl = `data:${outputBlob.type || "image/webp"};base64,${base64}`;

  const cleanSlug = slugifyFilename(preferredSlug || file.name);
  const suffix =
    preferredSlug === "portrait"
      ? ""
      : `-${Math.random().toString(36).slice(2, 6)}`;
  const fileName = `${cleanSlug}${suffix}.${ext}`;

  const subDir = folder === "root" ? "" : `${folder}/`;
  const publicPath = `/images/${subDir}${fileName}`;
  const repoPath = `public${publicPath}`;

  onProgress?.(100);

  return {
    repoPath,
    publicPath,
    name: fileName,
    folder,
    base64,
    previewUrl,
    originalBytes: file.size,
    optimizedBytes: outputBlob.size,
    width: targetWidth,
    height: targetHeight,
  };
}
