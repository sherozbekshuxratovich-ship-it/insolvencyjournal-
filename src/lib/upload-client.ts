const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

export interface LocalImage {
  file: File;
  fileName: string;
}

const localImages = new Map<string, LocalImage>();

export async function uploadImage(
  file: File,
  onProgress?: (percent: number) => void
): Promise<string> {
  const extension = ALLOWED_TYPES[file.type];

  if (!extension) {
    throw new Error("Faqat PNG, JPG yoki WEBP rasm yuklash mumkin.");
  }

  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Rasm hajmi 5 MB dan oshmasligi kerak.");
  }

  onProgress?.(50);

  const fileName = `${crypto.randomUUID()}.${extension}`;
  const url = URL.createObjectURL(file);

  localImages.set(url, { file, fileName });

  onProgress?.(100);

  return url;
}

export function getLocalImages(): Map<string, LocalImage> {
  return localImages;
}