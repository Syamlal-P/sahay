import { categories, schemes } from "../src/data/schemes.ts";
import { schemeMlDetails } from "../src/data/translations.ts";
import { getClientIdentifier, publicApiLimiter } from "../src/lib/rateLimit.ts";

export const config = {
  runtime: "edge"
};

const ALLOWED_CATEGORIES = new Set(["all", "education", "treatment", "family"]);

export default function handler(request: Request): Response {
  if (request.method !== "GET") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: {
        "Content-Type": "application/json",
        Allow: "GET",
        "X-Content-Type-Options": "nosniff"
      }
    });
  }

  const clientId = getClientIdentifier(request.headers);
  const rate = publicApiLimiter.check(clientId);

  const baseHeaders: Record<string, string> = {
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "X-RateLimit-Limit": String(rate.limit),
    "X-RateLimit-Remaining": String(rate.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rate.resetAt / 1000))
  };

  if (!rate.allowed) {
    return new Response(
      JSON.stringify({ error: "Too many requests. Please try again shortly." }),
      {
        status: 429,
        headers: {
          ...baseHeaders,
          "Retry-After": String(rate.retryAfterSeconds)
        }
      }
    );
  }

  const url = new URL(request.url);
  const rawQuery = (url.searchParams.get("q") ?? "").trim().slice(0, 120).toLowerCase();
  const rawCategory = (url.searchParams.get("category") ?? "all").trim().toLowerCase();
  const category = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : "all";

  const filtered = schemes.filter((scheme) => {
    if (category !== "all" && scheme.category !== category) return false;
    if (!rawQuery) return true;

    const ml = schemeMlDetails[scheme.id];
    const cat = categories.find((c) => c.id === scheme.category);
    const haystack = [
      scheme.nameEn,
      scheme.nameMl,
      scheme.purpose,
      ...scheme.eligibility,
      ...scheme.benefits.map((b) => `${b.level} ${b.amount}`),
      ...scheme.documents,
      cat?.nameEn ?? "",
      cat?.nameMl ?? "",
      ml?.purpose ?? "",
      ...(ml?.eligibility ?? []),
      ...(ml?.documents ?? []),
      ...(ml?.keywords ?? [])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(rawQuery);
  });

  return new Response(
    JSON.stringify({
      count: filtered.length,
      category,
      schemes: filtered
    }),
    {
      status: 200,
      headers: {
        ...baseHeaders,
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400"
      }
    }
  );
}
