// src/seed/seed.js
import { sequelize } from '../config/db.js';
import { Joke } from '../models/Joke.js';

// Quelques blagues de départ
const jokes = [
  { question: 'Quelle est la femelle du hamster ?', answer: 'L’Amsterdam' },
  { question: 'Que dit un oignon quand il se cogne ?', answer: 'Aïe' },
  { question: "Quel est l'animal le plus heureux ?", answer: 'Le hibou, parce que sa femme est chouette.' },
  { question: "Pourquoi le football c'est rigolo ?", answer: 'Parce que Thierry en rit' },
  { question: 'Quel est le sport le plus fruité ?', answer: 'La boxe, parce que tu te prends des pêches dans la poire et tu tombes dans les pommes.' },
];

// Exécution du seed
(async () => {
  try {
    await sequelize.sync({ force: true });  // recrée la table
    await Joke.bulkCreate(jokes);           // insère les blagues
    console.log(`✅ ${jokes.length} blagues insérées`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Erreur seed:', err);
    process.exit(1);
  }
})();
