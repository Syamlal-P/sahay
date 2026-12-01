import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { categories, schemes } from "./src/data/schemes.ts";
import { schemeMlDetails } from "./src/data/translations.ts";
import { getClientIdentifier, publicApiLimiter } from "./src/lib/rateLimit.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === "production";
const port = Number(process.env.PORT) || 3000;

const ALLOWED_CATEGORIES = new Set(["all", "education", "treatment", "family"]);

async function createServer() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  // Security headers across all responses
  app.use((_req, res, next) => {
    res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

    if (isProduction) {
      res.setHeader("X-Frame-Options", "DENY");
      res.setHeader(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
      );
    } else {
      // Dev mode keeps Vite inline preamble compatibility
      res.setHeader(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' ws: wss:; object-src 'none'; base-uri 'self'"
      );
    }
    next();
  });

  // Rate-limited public health & scheme search API routes
  app.get("/api/health", (req, res) => {
    const rate = publicApiLimiter.check(getClientIdentifier(req.headers));
    res.setHeader("X-RateLimit-Limit", String(rate.limit));
    res.setHeader("X-RateLimit-Remaining", String(rate.remaining));
    res.setHeader("X-RateLimit-Reset", String(Math.ceil(rate.resetAt / 1000)));
    if (!rate.allowed) {
      res.setHeader("Retry-After", String(rate.retryAfterSeconds));
      res.status(429).json({ error: "Too many requests" });
      return;
    }
    res.status(200).json({ status: "ok" });
  });

  app.get("/api/schemes", (req, res) => {
    const rate = publicApiLimiter.check(getClientIdentifier(req.headers));
    res.setHeader("X-RateLimit-Limit", String(rate.limit));
    res.setHeader("X-RateLimit-Remaining", String(rate.remaining));
    res.setHeader("X-RateLimit-Reset", String(Math.ceil(rate.resetAt / 1000)));

    if (!rate.allowed) {
      res.setHeader("Retry-After", String(rate.retryAfterSeconds));
      res.status(429).json({ error: "Too many requests. Please try again shortly." });
      return;
    }

    const rawQuery = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 120).toLowerCase() : "";
    const rawCat = typeof req.query.category === "string" ? req.query.category.trim().toLowerCase() : "all";
    const category = ALLOWED_CATEGORIES.has(rawCat) ? rawCat : "all";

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

    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json({ count: filtered.length, category, schemes: filtered });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(
      "/assets",
      express.static(path.join(distPath, "assets"), {
        maxAge: "1y",
        immutable: true
      })
    );
    app.use(
      "/src/assets",
      express.static(path.join(distPath, "src/assets"), {
        maxAge: "1y",
        immutable: true
      })
    );
    app.use(express.static(distPath, { maxAge: 0 }));

    app.get("*", (_req, res) => {
      const indexHtmlPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexHtmlPath)) {
        res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
        res.sendFile(indexHtmlPath);
      } else {
        res.status(404).send("Not found");
      }
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

createServer();
