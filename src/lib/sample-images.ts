/**
 * Picks one of the sample photos in public/sample (16:10 JPGs, credited in
 * public/sample/PHOTO-CREDITS.md and on /credits) for a listing, based on
 * keywords in its category. Purely illustrative: the photos do not show the
 * listed businesses, which is why every card keeps its "Sample listing" badge.
 */
const KIND_KEYWORDS: [kind: string, keywords: string[]][] = [
  ["marine", ["marine", "boat", "yacht", "dock"]],
  ["restaurant", ["restaurant", "food", "hospitality", "cafe", "bar", "catering"]],
  ["fitness", ["fitness", "health", "wellness", "medical", "spa", "gym"]],
  ["retail", ["retail", "store", "shop", "e-commerce", "ecommerce"]],
  ["franchise", ["franchise"]],
  [
    "commercial",
    ["commercial", "industrial", "manufactur", "warehouse", "distribution", "office", "flex"],
  ],
];

function hash(value: string) {
  let result = 0;
  for (let index = 0; index < value.length; index++) {
    result = (result * 31 + value.charCodeAt(index)) | 0;
  }
  return Math.abs(result);
}

export function getSampleImage(category: string, seed: string) {
  const lower = category.toLowerCase();
  const kind =
    KIND_KEYWORDS.find(([, keywords]) =>
      keywords.some((keyword) => lower.includes(keyword)),
    )?.[0] ?? "services";

  return `/sample/${kind}-${(hash(seed) % 3) + 1}.jpg`;
}
