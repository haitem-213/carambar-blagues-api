// src/app.js
// ─────────────────────────────────────────────────────────────────────────────
// Application Express principale : middlewares globaux, Swagger, routes v1,
// gestion des erreurs, et export de l'instance d'app.
// ─────────────────────────────────────────────────────────────────────────────

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

import jokeRoutes from './routes/v1/jokeRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// ── Middlewares globaux (sécurité, CORS, logs, JSON) ─────────────────────────
app.use(helmet());            // Sécurise quelques en-têtes HTTP
app.use(cors());              // Autorise les requêtes cross-origin
app.use(morgan('dev'));       // Logs HTTP en dev
app.use(express.json());      // Parse application/json

// ── Health check simple ──────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Carambar API', step: 4 });
});

// ── Configuration Swagger (OpenAPI) ──────────────────────────────────────────
// NB: swagger-jsdoc scanne les commentaires JSDoc (@openapi) dans les fichiers
//    de routes afin de générer le schéma OpenAPI.
const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Carambar Jokes API',
      version: '1.0.0',
      description: 'API des blagues Carambar (v1) avec Express + Sequelize + SQLite.',
    },
    servers: [
      { url: 'http://localhost:3000' }, // à compléter plus tard avec l’URL Render
      // { url: 'https://<render-app>.onrender.com' }
    ],
  },
  // Important: chemin précis (compatible Windows) vers les fichiers de routes.
  apis: ['./src/routes/v1/*.js'],
});

// UI Swagger servie sur /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ── Routes versionnées (v1) ──────────────────────────────────────────────────
app.use('/api/v1/jokes', jokeRoutes);

// ── Gestion des erreurs (404 puis handler global) ────────────────────────────
app.use(notFound);      // 404 pour routes non trouvées
app.use(errorHandler);  // Handler global (500, etc.)

export default app;


