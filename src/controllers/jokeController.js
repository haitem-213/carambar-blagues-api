// src/controllers/jokeController.js
// Contrôleurs des blagues: GET all, GET by id, GET random, POST, PUT (update), DELETE
// NB: le modèle Joke est importé en "named export" { Joke }
import { validationResult } from 'express-validator';
import { Joke } from '../models/Joke.js';

// GET /api/v1/jokes
export async function getAllJokes(req, res, next) {
  try {
    const jokes = await Joke.findAll({ order: [['id', 'ASC']] });
    res.json(jokes);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/jokes/:id
export async function getJokeById(req, res, next) {
  try {
    const { id } = req.params;
    const joke = await Joke.findByPk(id);
    if (!joke) return res.status(404).json({ message: 'Joke not found' });
    res.json(joke);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/jokes/random
export async function getRandomJoke(req, res, next) {
  try {
    const count = await Joke.count();
    if (count === 0) return res.status(404).json({ message: 'No jokes yet' });

    // Génère un offset aléatoire et récupère 1 ligne
    const offset = Math.floor(Math.random() * count);
    const rows = await Joke.findAll({ offset, limit: 1, order: [['id', 'ASC']] });
    const joke = rows[0];

    if (!joke) return res.status(404).json({ message: 'Joke not found' });
    res.json(joke);
  } catch (err) {
    next(err);
  }
}

// POST /api/v1/jokes
export async function createJoke(req, res, next) {
  try {
    // Vérification des erreurs de validation (express-validator)
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const { question, answer, category, author } = req.body;
    const joke = await Joke.create({ question, answer, category, author });
    res.status(201).json(joke);
  } catch (err) {
    next(err);
  }
}

// PUT /api/v1/jokes/:id  (mise à jour partielle)
export async function updateJoke(req, res, next) {
  try {
    const { id } = req.params;
    const joke = await Joke.findByPk(id);
    if (!joke) {
      return res.status(404).json({ message: 'Joke not found' });
    }

    // Champs facultatifs: on met à jour seulement ceux fournis
    const { question, answer, category, author } = req.body;

    if (typeof question === 'string') joke.question = question.trim();
    if (typeof answer === 'string')   joke.answer   = answer.trim();
    if (typeof category === 'string') joke.category = category.trim();
    if (typeof author === 'string')   joke.author   = author.trim();

    await joke.save();
    return res.json(joke);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/v1/jokes/:id
export async function deleteJoke(req, res, next) {
  try {
    const { id } = req.params;
    const joke = await Joke.findByPk(id);
    if (!joke) {
      return res.status(404).json({ message: 'Joke not found' });
    }
    await joke.destroy();
    return res.status(204).send(); // No Content
  } catch (err) {
    next(err);
  }
}
