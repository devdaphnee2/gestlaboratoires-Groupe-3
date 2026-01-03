const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');

const router = express.Router();

/**
 * POST /register
 * Création d'un nouvel utilisateur
 */
router.post('/', async (req, res) => {
  try {
    const { nom, prenom, email, mot_de_passe, mot_de_passe_confirm, role } = req.body;

    // Vérification des champs obligatoires
    if (!nom || !prenom || !email || !mot_de_passe || !mot_de_passe_confirm || !role) {
      return res.status(400).json({ message: 'Tous les champs sont obligatoires' });
    }

    // Vérification mot de passe = confirmation
    if (mot_de_passe !== mot_de_passe_confirm) {
      return res.status(400).json({ message: 'Les mots de passe ne correspondent pas' });
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await pool.query(
      'SELECT * FROM utilisateur WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({ message: 'Email déjà utilisé' });
    }

    // Hasher le mot de passe
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(mot_de_passe, saltRounds);

    // Insérer l'utilisateur
    const result = await pool.query(
      `INSERT INTO utilisateur (nom, prenom, email, mot_de_passe)
       VALUES ($1, $2, $3, $4) RETURNING id_utilisateur, nom, prenom, email`,
      [nom, prenom, email, hashedPassword]
    );

    const user = result.rows[0];

    // Assigner le rôle
    await pool.query(
      `INSERT INTO utilisateur_role (id_utilisateur, id_role)
       SELECT $1, id_role FROM role WHERE code_role = $2`,
      [user.id_utilisateur, role]
    );

    // Générer le JWT
    const token = jwt.sign(
      { id: user.id_utilisateur, email: user.email, role },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.status(201).json({
      message: 'Inscription réussie',
      token,
      utilisateur: { id: user.id_utilisateur, nom: user.nom, prenom: user.prenom, email: user.email, role }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
