const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const pool = require('./config/database');
const registerRoutes = require('./routes/register.routes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir les fichiers statiques (uploads)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Route de test
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API Gestion Laboratoires - IUC/SIAC',
    status: 'En ligne',
    date: new Date().toLocaleString()
  });
});
// Test connexion DB
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Erreur connexion DB', err);
  } else {
    console.log('✅ Connexion PostgreSQL OK à', res.rows[0].now);
  }
});

app.use('/register', registerRoutes);
// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});