Plateforme Web de Gestion des Réservations et Utilisations des Laboratoires

Projet 1 – TLP-PAM – IUC3IAC
Par M. TEKOUDJOU F. Xavier

Cette application web permet de mieux planifier et suivre l'utilisation des laboratoires dans une institution comme l’IUC. Elle résout les problèmes liés aux réservations et à l’utilisation des laboratoires pour les TP et examens pratiques.

Membres du projet

Ngankam Richarda : Administrateur, responsable de la gestion des laboratoires et de la supervision générale.
Towa Daphnée : Responsable de laboratoire, en charge de la validation des réservations et du suivi des laboratoires.
Teulale Simo : Enseignant, chargé des réservations et du suivi des incidents.

Objectifs

Faciliter les réservations de laboratoires à distance.
Suivre l’état et l’utilisation des laboratoires en temps réel.
Réduire les conflits d’accès et optimiser l’utilisation des ressources.
Permettre la gestion des incidents et le suivi historique des utilisations.

Fonctionnalités

Pour l’administrateur

Créer et mettre à jour les laboratoires (capacité, configuration, responsable).
Avoir une vue panoramique de tous les laboratoires et réservations.
Suivre les réservations validées et les utilisations passées.

Pour le responsable de laboratoire

Préparer le laboratoire pour les TP.
Valider ou modifier les réservations en cours.
Historiser les incidents ou signaler le bon état du laboratoire.

Pour l’enseignant

Faire des réservations via un formulaire en ligne (choix du laboratoire, nombre d’étudiants, outils nécessaires, horaires).
Recevoir des tickets numériques confirmant la réservation.
Signaler les incidents survenus lors du TP ou de l’examen.

Sorties souhaitées à l’écran

État actuel de chaque laboratoire.
Liste des réservations en cours.
Réservations valides pour une période donnée.
Historique des utilisations des laboratoires.

Technologies utilisées

Frontend : React.js, Tailwind CSS
Backend : Node.js / API REST (selon implémentation)
Base de données : PostgreSQL
Autres éléments : Authentification des comptes (Administrateur, Responsable, Enseignant), application responsive et mobile-friendly, support IPv6.

Installation et démarrage

Cloner le dépôt :
git clone https://github.com/devdaphnee2/gestlaboratoires-Groupe-3.git

Installer les dépendances :
npm install

Lancer le serveur de développement :
npm run dev

Ouvrir le navigateur sur http://localhost:5173

Structure du projet

/src
/components : Composants React (Dashboard, Formulaires, Tickets)
/pages : Pages principales
/assets : Images et logos
App.jsx : Composant principal
main.jsx : Point d’entrée React

/database
schema.sql : Scripts de création de tables
seed.sql : Données d’exemple

Livrables attendus

Dossier du projet avec analyse, modélisation des données, cas d’utilisation, diagrammes de classes, schéma de base de données et maquettes d’interfaces.
Application web fonctionnelle et responsive.
Code source complet.
Présentation finale devant l’enseignant.

Notes

L’application est conçue pour être évolutive et permettre l’ajout de nouvelles fonctionnalités dans des versions futures.
Le projet reste la propriété de l’enseignant qui l’a défini.
