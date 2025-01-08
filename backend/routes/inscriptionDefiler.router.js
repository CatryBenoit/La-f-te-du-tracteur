const express = require('express');
const router = express.Router();
const inscriptionController = require('../controllers/inscriptionDefiler.controller');

// Endpoint pour gérer les inscriptions
router.post('/', inscriptionController.handleInscription);

module.exports = router;
