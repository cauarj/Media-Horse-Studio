import { ClientMedia } from "./types";

function placeholderSvg(label: string, accent: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.6"/>
        <stop offset="100%" stop-color="#080808"/>
      </linearGradient>
    </defs>
    <rect width="800" height="1000" fill="#080808"/>
    <rect width="800" height="1000" fill="url(#g)"/>
    <rect x="40" y="40" width="720" height="920" fill="none" stroke="#C8A15A" stroke-opacity="0.4" stroke-width="2"/>
    <text x="400" y="500" font-family="Georgia, serif" font-size="40" fill="#F6F2EA" text-anchor="middle">${label}</text>
    <text x="400" y="550" font-family="Inter, sans-serif" font-size="14" fill="#9A9A9A" text-anchor="middle" letter-spacing="4">PLACEHOLDER · MEDIA HORSE STUDIO</text>
  </svg>`;
  return `data:image/svg+xml;base64,${typeof window === "undefined" ? Buffer.from(svg).toString("base64") : btoa(svg)}`;
}

export const MOCK_MEDIA: ClientMedia[] = [
  {
    id: "media-01",
    client_id: "jockey-01",
    file_path: placeholderSvg("Portrait", "#123C2C"),
    original_filename: "buick-portrait-01.jpg",
    image_type: "portrait",
    usage_status: "available",
    priority: "high",
    notes: "Studio portrait. Approved for editorial use.",
    is_preferred: true,
    uploaded_at: new Date("2024-04-10"),
    last_used_at: null,
    created_at: new Date("2024-04-10"),
    updated_at: new Date("2024-04-10"),
  },
  {
    id: "media-02",
    client_id: "jockey-01",
    file_path: placeholderSvg("Racing action", "#C8A15A"),
    original_filename: "buick-action-ascot.jpg",
    image_type: "racing_action",
    usage_status: "queued",
    priority: "high",
    notes: "Royal Ascot 2024. High-impact image.",
    uploaded_at: new Date("2024-04-12"),
    last_used_at: null,
    created_at: new Date("2024-04-12"),
    updated_at: new Date("2024-04-15"),
  },
  {
    id: "media-03",
    client_id: "jockey-01",
    file_path: placeholderSvg("Podium", "#9A9A9A"),
    original_filename: "buick-podium-newmarket.jpg",
    image_type: "podium",
    usage_status: "used",
    priority: "medium",
    notes: "Newmarket victory. Used in winning card.",
    uploaded_at: new Date("2024-03-20"),
    last_used_at: new Date("2024-04-01"),
    created_at: new Date("2024-03-20"),
    updated_at: new Date("2024-04-01"),
  },
];
