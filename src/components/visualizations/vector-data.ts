/**
 * Illustrative 2D "embedding space" shared by the vector visualizers.
 * Real embeddings have hundreds of dimensions; 2D keeps the geometry visible.
 * Points are placed by meaning: leave policy, IT support and expenses form clusters.
 */
export interface VectorPoint {
  id: string;
  text: string;
  doc: "handbook" | "it-guide" | "finance";
  x: number;
  y: number;
}

const polar = (angleDeg: number, r: number) => {
  const a = (angleDeg * Math.PI) / 180;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r };
};

const raw: [string, VectorPoint["doc"], number, number][] = [
  ["New hires receive 20 days of paid leave.", "handbook", 28, 0.82],
  ["Unused vacation days roll over up to 5 days.", "handbook", 38, 0.74],
  ["Sick leave does not count against vacation.", "handbook", 18, 0.7],
  ["Parental leave is 16 weeks, fully paid.", "handbook", 48, 0.66],
  ["Public holidays follow the local calendar.", "handbook", 10, 0.58],
  ["Request time off in the HR portal.", "handbook", 58, 0.62],
  ["Reset your VPN password from the IT portal.", "it-guide", 148, 0.8],
  ["Laptops are replaced every three years.", "it-guide", 162, 0.68],
  ["Report phishing emails to security@.", "it-guide", 135, 0.72],
  ["Install software only from the app catalog.", "it-guide", 172, 0.6],
  ["Enable two-factor authentication on all accounts.", "it-guide", 125, 0.64],
  ["Taxi rides are reimbursed with a receipt.", "finance", 255, 0.8],
  ["Submit expenses within 30 days.", "finance", 268, 0.7],
  ["Meals during travel are capped at $60 per day.", "finance", 242, 0.66],
  ["Corporate cards must not be used personally.", "finance", 282, 0.62],
  ["Per-diem rates differ by country.", "finance", 232, 0.58],
  ["Remote workers get a home-office stipend.", "finance", 305, 0.55],
  ["Remote work requires manager approval.", "handbook", 330, 0.5],
];

export const vectorPoints: VectorPoint[] = raw.map(([text, doc, angle, r], i) => ({ id: `c${i + 1}`, text, doc, ...polar(angle, r) }));

export const docColors: Record<VectorPoint["doc"], string> = {
  handbook: "#a78bfa",
  "it-guide": "#22d3ee",
  finance: "#fbbf24",
};

export const docLabels: Record<VectorPoint["doc"], string> = {
  handbook: "handbook.pdf",
  "it-guide": "it-guide.pdf",
  finance: "finance-policy.pdf",
};

export function cosine(a: { x: number; y: number }, b: { x: number; y: number }): number {
  const dot = a.x * b.x + a.y * b.y;
  const na = Math.hypot(a.x, a.y);
  const nb = Math.hypot(b.x, b.y);
  return na === 0 || nb === 0 ? 0 : dot / (na * nb);
}

export function dot(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return a.x * b.x + a.y * b.y;
}

export function euclidean(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
