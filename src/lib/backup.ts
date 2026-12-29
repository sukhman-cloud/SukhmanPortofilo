import JSZip from "jszip";
import { db, type FoodLog, type Photo, type TripItem } from "./db";
import { getLock, type LockConfig } from "./lock";

// Backup = one .zip file saved on the phone. Nothing is uploaded anywhere.

const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
  "image/gif": "gif",
};

type PhotoRecord = Omit<Photo, "image" | "thumb"> & {
  imagePath: string;
  imageType: string;
  thumbPath: string;
  thumbType: string;
};

export async function exportBackup(): Promise<Blob> {
  const zip = new JSZip();
  const [habits, habitLogs, journal, trips, photos, periodDays, pimples, supplies, items, news, newsNotes, exercises, workouts, routines, bodyLogs, foodLogs, customFoods, fitDays, fitTests, sleepLogs, bodyNotes, engNotes, fitMeta, bizTasks, bizMoney] = await Promise.all([
    db.habits.toArray(),
    db.habitLogs.toArray(),
    db.journal.toArray(),
    db.trips.toArray(),
    db.photos.toArray(),
    db.periodDays.toArray(),
    db.pimples.toArray(),
    db.supplies.toArray(),
    db.tripItems.toArray(),
    db.news.toArray(),
    db.newsNotes.toArray(),
    db.exercises.toArray(),
    db.workouts.toArray(),
    db.routines.toArray(),
    db.bodyLogs.toArray(),
    db.foodLogs.toArray(),
    db.customFoods.toArray(),
    db.fitDays.toArray(),
    db.fitTests.toArray(),
    db.sleepLogs.toArray(),
    db.bodyNotes.toArray(),
    db.engNotes.toArray(),
    db.meta.bulkGet(["fitProfile", "fitPlan", "workoutGoal", "supplements", "fitReviews", "fitIntake", "bizPlan", "bizLessons", "bizSaved", "growthLessons", "careerRead"]),
    db.bizTasks.toArray(),
    db.bizMoney.toArray(),
  ]);
  const tripItems = items.map(({ image, thumb, ...rest }) => {
    const out: Record<string, unknown> = { ...rest };
    if (image) {
      out.imagePath = `items/${rest.id}.${EXT[image.type] ?? "jpg"}`;
      out.imageType = image.type;
      zip.file(out.imagePath as string, image);
    }
    if (thumb) {
      out.thumbPath = `items/${rest.id}-thumb.jpg`;
      out.thumbType = thumb.type;
      zip.file(out.thumbPath as string, thumb);
    }
    return out;
  });
  const foodOut = foodLogs.map(({ photo, ...rest }) => {
    if (!photo) return rest;
    const photoPath = `food/${rest.id}.jpg`;
    zip.file(photoPath, photo);
    return { ...rest, photoPath, photoType: photo.type };
  });
  const photoRecords: PhotoRecord[] = photos.map(({ image, thumb, ...rest }) => {
    const imagePath = `photos/${rest.id}.${EXT[image.type] ?? "jpg"}`;
    const thumbPath = `thumbs/${rest.id}.jpg`;
    zip.file(imagePath, image);
    zip.file(thumbPath, thumb);
    return { ...rest, imagePath, imageType: image.type, thumbPath, thumbType: thumb.type };
  });
  zip.file(
    "data.json",
    JSON.stringify({ app: "sukhman-life", version: 1, exportedAt: Date.now(), habits, habitLogs, journal, trips, periodDays, pimples, supplies, tripItems, news, newsNotes, exercises, workouts, routines, bodyLogs, foodLogs: foodOut, customFoods, fitDays, fitTests, sleepLogs, bodyNotes, engNotes, fitMeta: fitMeta.filter(Boolean), bizTasks, bizMoney, photos: photoRecords, lock: getLock() }),
  );
  return zip.generateAsync({ type: "blob", compression: "STORE" });
}

/** Reads only the lock inside a backup file, without restoring anything. */
export async function readBackupLock(file: Blob): Promise<LockConfig | null> {
  try {
    const zip = await JSZip.loadAsync(file);
    const data = JSON.parse(await zip.file("data.json")!.async("string"));
    if (data?.app !== "sukhman-life") throw new Error();
    return data.lock?.password?.hash ? (data.lock as LockConfig) : null;
  } catch {
    throw new Error("NOT_BACKUP");
  }
}

/** Restores all data. Returns the lock saved in the backup (only fingerprints, never the password). */
export async function importBackup(file: Blob): Promise<{ lock: LockConfig | null }> {
  let zip: JSZip;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let data: any;
  try {
    zip = await JSZip.loadAsync(file);
    data = JSON.parse(await zip.file("data.json")!.async("string"));
  } catch {
    throw new Error("NOT_BACKUP");
  }
  if (data?.app !== "sukhman-life") throw new Error("NOT_BACKUP");

  const photos: Photo[] = [];
  for (const p of data.photos as PhotoRecord[]) {
    const { imagePath, imageType, thumbPath, thumbType, ...rest } = p;
    const img = zip.file(imagePath);
    const th = zip.file(thumbPath);
    if (!img) continue;
    const image = new Blob([await img.async("arraybuffer")], { type: imageType });
    const thumb = th ? new Blob([await th.async("arraybuffer")], { type: thumbType }) : image;
    photos.push({ ...rest, image, thumb });
  }

  const foodLogs: FoodLog[] = [];
  for (const f of (data.foodLogs ?? []) as (FoodLog & { photoPath?: string; photoType?: string })[]) {
    const { photoPath, photoType, ...rest } = f;
    const file = photoPath ? zip.file(photoPath) : null;
    foodLogs.push(file ? { ...rest, photo: new Blob([await file.async("arraybuffer")], { type: photoType || "image/jpeg" }) } : rest);
  }

  const tripItems: TripItem[] = [];
  for (const it of (data.tripItems ?? []) as (TripItem & { imagePath?: string; imageType?: string; thumbPath?: string; thumbType?: string })[]) {
    const { imagePath, imageType, thumbPath, thumbType, ...rest } = it;
    const img = imagePath ? zip.file(imagePath) : null;
    const th = thumbPath ? zip.file(thumbPath) : null;
    const image = img ? new Blob([await img.async("arraybuffer")], { type: imageType }) : null;
    const thumb = th ? new Blob([await th.async("arraybuffer")], { type: thumbType }) : image;
    tripItems.push({ ...rest, image, thumb });
  }

  await db.transaction("rw", [db.habits, db.habitLogs, db.journal, db.trips, db.photos, db.periodDays, db.pimples, db.supplies, db.tripItems, db.news, db.newsNotes, db.exercises, db.workouts, db.routines, db.bodyLogs, db.foodLogs, db.customFoods, db.fitDays, db.fitTests, db.sleepLogs, db.bodyNotes, db.engNotes, db.meta, db.bizTasks, db.bizMoney], async () => {
    await Promise.all([db.habits.clear(), db.habitLogs.clear(), db.journal.clear(), db.trips.clear(), db.photos.clear(), db.periodDays.clear(), db.pimples.clear(), db.supplies.clear(), db.tripItems.clear(), db.news.clear(), db.newsNotes.clear(), db.exercises.clear(), db.workouts.clear(), db.routines.clear(), db.bodyLogs.clear(), db.foodLogs.clear(), db.customFoods.clear(), db.fitDays.clear(), db.fitTests.clear(), db.sleepLogs.clear(), db.bodyNotes.clear(), db.engNotes.clear(), db.bizTasks.clear(), db.bizMoney.clear()]);
    await db.habits.bulkPut(data.habits);
    await db.habitLogs.bulkPut(data.habitLogs);
    await db.journal.bulkPut(data.journal);
    await db.trips.bulkPut(data.trips);
    await db.photos.bulkPut(photos);
    await db.periodDays.bulkPut(data.periodDays ?? []);
    await db.pimples.bulkPut(data.pimples ?? []);
    await db.supplies.bulkPut(data.supplies ?? []);
    await db.tripItems.bulkPut(tripItems);
    await db.news.bulkPut(data.news ?? []);
    await db.newsNotes.bulkPut(data.newsNotes ?? []);
    await db.exercises.bulkPut(data.exercises ?? []);
    await db.workouts.bulkPut(data.workouts ?? []);
    await db.routines.bulkPut(data.routines ?? []);
    await db.bodyLogs.bulkPut(data.bodyLogs ?? []);
    await db.foodLogs.bulkPut(foodLogs);
    await db.bizTasks.bulkPut(data.bizTasks ?? []);
    await db.bizMoney.bulkPut(data.bizMoney ?? []);
    await db.customFoods.bulkPut(data.customFoods ?? []);
    await db.fitDays.bulkPut(data.fitDays ?? []);
    await db.fitTests.bulkPut(data.fitTests ?? []);
    await db.sleepLogs.bulkPut(data.sleepLogs ?? []);
    await db.bodyNotes.bulkPut(data.bodyNotes ?? []);
    await db.engNotes.bulkPut(data.engNotes ?? []);
    await db.meta.bulkPut(data.fitMeta ?? []);
  });
  return { lock: data.lock?.password?.hash ? (data.lock as LockConfig) : null };
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
