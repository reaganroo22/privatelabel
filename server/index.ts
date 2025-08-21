import cors from "cors";
import express, { Express } from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createServer(): Express {
  const app = express();
  
  // Middleware
  app.use(cors());
  app.use(express.json());
  
  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", service: "McDonough Market API" });
  });

  // Serve static files in production
  if (process.env.NODE_ENV === "production") {
    const spaPath = path.resolve(__dirname, "..", "spa");
    app.use(express.static(spaPath));
    
    // Serve index.html for all non-API routes (SPA routing)
    app.get("*", (req, res) => {
      res.sendFile(path.join(spaPath, "index.html"));
    });
  }

  return app;
}

// Start server if this file is run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const app = createServer();
  const port = process.env.PORT || 3000;
  
  app.listen(port, () => {
    console.log(`McDonough Market server running on port ${port}`);
  });
}