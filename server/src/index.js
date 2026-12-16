import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import { seedInitialDatabase } from './utils/seedData.js';

import authRoutes from './routes/authRoutes.js';
import contentRoutes from './routes/contentRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import teamRoutes from './routes/teamRoutes.js';
import newsRoutes from './routes/newsRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import proposalRoutes from './routes/proposalRoutes.js';

dotenv.config();

import compression from 'compression';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

const dbState = {
  status: 'connecting',
  error: null,
};

async function initializeDatabase() {
  const result = await connectDB();
  if (result.ok) {
    dbState.status = 'connected';
    dbState.error = null;
    await seedInitialDatabase();
  } else {
    dbState.status = 'error';
    dbState.error = result.error;
  }
}

initializeDatabase().catch((err) => {
  dbState.status = 'error';
  dbState.error = err.message;
  console.error(`[Startup DB Error] ${err.message}`);
});

// Performance: Response compression (gzip / deflate)
app.use(compression());

// Middleware
app.use(cors({
  origin: '*',
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Static uploads directory with caching
app.use('/uploads', express.static(path.join(__dirname, '../uploads'), {
  maxAge: '7d',
  immutable: true,
}));

// Static frontend build (for production single-domain hosting)
const publicDir = path.join(__dirname, '../public');
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir, {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      } else if (/\.(glb|gltf|woff2|wasm|js|css|jpeg|jpg|png|svg)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
      }
    },
  }));
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'AAU Biomedical Design Studio Backend API',
    db: dbState.status,
    dbError: dbState.error,
    hasMongoUri: Boolean(process.env.MONGODB_URI),
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/team', teamRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/proposals', proposalRoutes);

// SPA fallback for React Router routes
const indexHtmlPath = path.join(publicDir, 'index.html');
if (fs.existsSync(indexHtmlPath)) {
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(indexHtmlPath);
  });
}

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(`[Server Error] ${err.stack || err.message}`);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(` AAU Biomedical Design Studio Backend API`);
  console.log(` Running on: http://localhost:${PORT}`);
  console.log(` Health: http://localhost:${PORT}/api/health`);
  console.log(`======================================================\n`);
});
