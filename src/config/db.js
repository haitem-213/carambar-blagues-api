// src/config/db.js
import { Sequelize } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// Fichier SQLite (créé automatiquement s'il n'existe pas)
const dbPath = path.join(__dirname, '../../data/database.sqlite');

// Instance Sequelize configurée pour SQLite
export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: dbPath,
  logging: false,
});

// Vérifie la connexion à la DB
export async function connectDb() {
  try {
    await sequelize.authenticate();
    console.log('✅ Connexion SQLite OK');
  } catch (err) {
    console.error('❌ Erreur de connexion DB:', err);
    process.exit(1);
  }
}
