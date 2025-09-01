// src/models/Joke.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

// Modèle Joke : contient une question et une réponse
export const Joke = sequelize.define('Joke', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  question: { type: DataTypes.STRING, allowNull: false },
  answer:   { type: DataTypes.STRING, allowNull: false },
}, {
  tableName: 'jokes',
  timestamps: true,
});
