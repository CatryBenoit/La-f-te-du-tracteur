const express = require('express');
const router = express.Router();
const inscriptionController = require('../controllers/inscriptionDefiler.controller');

// endpoint pour gérer inscriptions
router.post('/', inscriptionController.handleInscription);

module.exports = router;
