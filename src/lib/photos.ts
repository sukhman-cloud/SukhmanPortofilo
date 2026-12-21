import exifr from "exifr";

// Photos are never filtered or edited. We only read the date/location the
// camera already saved inside the file, and make a small preview copy.

export interface PhotoMeta {
  takenAt: number | null;
  lat: number | null;
  lng: number | null;
}

export async function readPhotoMeta(file: Blob): Promise<PhotoMeta> {
  try {
    const data = await exifr.parse(file, { tiff: true, exif: true, gps: true });
    const date: unknown = data?.DateTimeOriginal ?? data?.CreateDate ?? data?.ModifyDate;
    const lat = typeof data?.latitude === "number" ? data.latitude : null;
    const lng = typeof data?.longitude === "number" ? data.longitude : null;
    return {
      takenAt: date instanceof Date && !isNaN(date.getTime()) ? date.getTime() : null,
      lat,
      lng,
    };
  } catch {
    return { takenAt: null, lat: null, lng: null };
  }
}

async function scaled(file: Blob, maxSide: number, quality: number): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob failed"))), "image/jpeg", quality),
  );
}

/** Small preview for grids. */
export function makeThumb(file: Blob): Promise<Blob> {
  return scaled(file, 480, 0.8);
}

/** Same photo, just fewer pixels (only used when "original" is switched off). */
export function resizeImage(file: Blob): Promise<Blob> {
  return scaled(file, 2560, 0.92);
}

export function getKeepOriginal(): boolean {
  return localStorage.getItem("keepOriginal") !== "false";
}

export function setKeepOriginal(v: boolean) {
  localStorage.setItem("keepOriginal", String(v));
}
