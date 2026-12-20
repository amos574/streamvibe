const BASE_URL = "https://api.tvmaze.com";

function stripHtml(html = "") {
  return html.replace(/<[^>]+>/g, "").trim();
}

export function normalizeShow(raw) {
  return {
    id: raw.id,
    title: raw.name || "Untitled Show",
    genre: raw.genres?.[0] || "Drama",
    genres: raw.genres || [],
    year: raw.premiered ? Number(raw.premiered.slice(0, 4)) : 2026,
    rating: raw.rating?.average ?? 7.5,
    trending: (raw.rating?.average ?? 0) >= 8.2,
    poster:
      raw.image?.medium ||
      raw.image?.original ||
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80",
    backdrop: raw.image?.original || raw.image?.medium || "",
    description:
      stripHtml(raw.summary) ||
      "Streaming now on StreamVibe. Click to explore show details.",
    network: raw.network?.name || raw.webChannel?.name || "StreamVibe Original",
    status: raw.status || "Returning Series",
    runtime: raw.averageRuntime || raw.runtime || 45,
    language: raw.language || "English",
    officialSite: raw.officialSite || raw.url || ""
  };
}

export async function fetchShows(limit = 36) {
  const response = await fetch(`${BASE_URL}/shows`);
  if (!response.ok) {
    throw new Error("Failed to load shows from TVMaze.");
  }
  const data = await response.json();
  return data.slice(0, limit).map(normalizeShow);
}

export async function searchShows(query) {
  const response = await fetch(
    `${BASE_URL}/search/shows?q=${encodeURIComponent(query)}`
  );
  if (!response.ok) {
    throw new Error("Failed to search shows.");
  }
  const data = await response.json();
  return data.map((item) => normalizeShow(item.show));
}

export async function fetchShowById(id) {
  const response = await fetch(`${BASE_URL}/shows/${id}`);
  if (!response.ok) {
    throw new Error("Show not found.");
  }
  const data = await response.json();
  return normalizeShow(data);
}
export async function fetchShowCast(id) {
  const response = await fetch(`${BASE_URL}/shows/${id}/cast`);
  if (!response.ok) return [];
  const data = await response.json();
  return data.slice(0, 10).map((item) => ({
    id: `${item.person.id}-${item.character.id}`,
    name: item.person.name,
    character: item.character.name,
    image:
      item.person.image?.medium ||
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=200&q=80"
  }));
}

export async function fetchShowEpisodes(id) {
  const response = await fetch(`${BASE_URL}/shows/${id}/episodes`);
  if (!response.ok) return [];
  const data = await response.json();
  return data.slice(0, 8).map((ep) => ({
    id: ep.id,
    name: ep.name,
    season: ep.season,
    number: ep.number,
    airdate: ep.airdate,
    runtime: ep.runtime || 45,
    image: ep.image?.medium || ""
  }));
}