const cache = new Map();

export async function getSummary(book, chapter) {
  const key = `${book} ${chapter}`;
  if (cache.has(key)) return cache.get(key);

  const res = await fetch(
    `/api/summary?${new URLSearchParams({ book, chapter })}`,
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.overview) {
    throw new Error(
      data.error || "The summary could not be loaded. Please try again.",
    );
  }
  cache.set(key, data);
  return data;
}
