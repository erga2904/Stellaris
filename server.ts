import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import axios from "axios";
import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";
import { translate } from "google-translate-api-x";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// API Route for non-AI scraping
app.get("/api/scrape", async (req, res) => {
  const { url } = req.query;
  if (!url || typeof url !== "string") {
    return res.status(400).json({ error: "URL is required" });
  }

  try {
    console.log(`Scraping URL: ${url}`);
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
      timeout: 10000
    });

    const dom = new JSDOM(response.data, { url });
    const reader = new Readability(dom.window.document);
    const article = reader.parse();

    if (!article) {
      return res.status(404).json({ error: "Could not extract article content" });
    }

    // Return the extracted text/content
    res.json({
      title: article.title,
      content: article.textContent,
      excerpt: article.excerpt,
      siteName: article.siteName
    });
  } catch (error: any) {
    console.error('Scraping error:', error.message);
    res.status(500).json({ error: "Failed to scrape article", details: error.message });
  }
});

// API Route for non-AI translation
app.post("/api/translate", async (req, res) => {
  const { text, to } = req.body;
  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "Text is required" });
  }

  try {
    console.log(`Translating text to: ${to || 'id'}`);
    // google-translate-api-x handles large text by splitting it internally if needed
    const result = await translate(text, { to: to || 'id' });
    res.json({ text: result.text });
  } catch (error: any) {
    console.error('Translation error:', error.message);
    res.status(500).json({ error: "Failed to translate text", details: error.message });
  }
});

async function setupVite() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

setupVite().then(() => {
  if (process.env.NODE_ENV !== 'production') {
    const PORT = 3000;
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  }
});

export default app;
