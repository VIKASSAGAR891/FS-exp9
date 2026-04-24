import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Logging middleware
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });

  // Basic Auth Mock Middleware for API
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        res.setHeader('WWW-Authenticate', 'Basic');
        return res.status(401).send('Authentication required');
      }

      const auth = Buffer.from(authHeader.split(' ')[1], 'base64').toString().split(':');
      const username = auth[0];
      // In this demo, any password works. Role is determined by username.
      (req as any).user = { username };
    }
    next();
  });

  // API routes
  app.get("/api/user/profile", (req, res) => {
    const user = (req as any).user;
    res.json({ 
      message: `Successfully accessed profile matching role: ${user.username.includes('admin') ? 'ADMIN' : 'USER'}`,
      username: user.username,
      role: user.username.includes('admin') ? 'ADMIN' : 'USER'
    });
  });

  app.get("/api/admin/dashboard", (req, res) => {
    const user = (req as any).user;
    if (!user.username.includes("admin")) {
      return res.status(403).json({ message: "Access Denied: You do not have the ADMIN role." });
    }
    res.json({ 
      message: "Access Granted to Admin Dashboard!",
      stats: {
        users: 1240,
        transactions: 89,
        uptime: "99.9%"
      }
    });
  });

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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
