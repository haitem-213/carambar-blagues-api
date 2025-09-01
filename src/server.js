// src/server.js
import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { sequelize, connectDb } from './config/db.js';

const PORT = process.env.PORT || 3000;

// Lancement du serveur + connexion DB
(async () => {
  await connectDb();           // connexion à SQLite
  await sequelize.sync();      // crée les tables si elles n'existent pas

  app.listen(PORT, () => {
    console.log(`API démarrée sur http://localhost:${PORT} ✅`);
  });
})();

