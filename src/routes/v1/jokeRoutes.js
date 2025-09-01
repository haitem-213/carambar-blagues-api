// src/routes/v1/jokeRoutes.js
import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAllJokes,
  getJokeById,
  getRandomJoke,
  createJoke,
  updateJoke,
  deleteJoke,
} from '../../controllers/jokeController.js';

const router = Router();

// Middleware local pour garantir un id numérique
function numericIdOnly(req, res, next) {
  if (!/^\d+$/.test(req.params.id)) {
    return res.status(404).json({ message: 'Route not found' });
  }
  next();
}

/**
 * @openapi
 * tags:
 *   - name: Jokes
 *     description: Endpoints de blagues (v1)
 */

/**
 * @openapi
 * /api/v1/jokes:
 *   get:
 *     summary: Liste toutes les blagues
 *     tags: [Jokes]
 *     responses:
 *       200: { description: OK }
 */
router.get('/', getAllJokes);

/**
 * @openapi
 * /api/v1/jokes/random:
 *   get:
 *     summary: Récupère une blague aléatoire
 *     tags: [Jokes]
 *     responses:
 *       200: { description: OK }
 *       404: { description: No jokes yet }
 */
router.get('/random', getRandomJoke);

/**
 * @openapi
 * /api/v1/jokes/{id}:
 *   get:
 *     summary: Récupère une blague par ID (numérique)
 *     tags: [Jokes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: OK }
 *       404: { description: Not found }
 */
router.get('/:id', numericIdOnly, getJokeById);

/**
 * @openapi
 * /api/v1/jokes:
 *   post:
 *     summary: Ajoute une blague
 *     tags: [Jokes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [question, answer]
 *             properties:
 *               question: { type: string }
 *               answer:   { type: string }
 *               category: { type: string }
 *               author:   { type: string }
 *     responses:
 *       201: { description: Created }
 *       422: { description: Validation error }
 */
router.post(
  '/',
  body('question').isString().trim().notEmpty(),
  body('answer').isString().trim().notEmpty(),
  body('category').optional().isString().trim(),
  body('author').optional().isString().trim(),
  createJoke
);

/**
 * @openapi
 * /api/v1/jokes/{id}:
 *   put:
 *     summary: Met à jour une blague (partiellement)
 *     tags: [Jokes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               question: { type: string }
 *               answer:   { type: string }
 *               category: { type: string }
 *               author:   { type: string }
 *     responses:
 *       200: { description: OK }
 *       404: { description: Not found }
 */
router.put(
  '/:id',
  numericIdOnly,
  body('question').optional().isString().trim().notEmpty(),
  body('answer').optional().isString().trim().notEmpty(),
  body('category').optional().isString().trim(),
  body('author').optional().isString().trim(),
  updateJoke
);

/**
 * @openapi
 * /api/v1/jokes/{id}:
 *   delete:
 *     summary: Supprime une blague
 *     tags: [Jokes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204: { description: Deleted }
 *       404: { description: Not found }
 */
router.delete('/:id', numericIdOnly, deleteJoke);

export default router;
