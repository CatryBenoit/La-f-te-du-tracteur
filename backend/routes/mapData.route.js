const express = require('express');
const mapController = require('../controllers/mapData.controller');

const router = express.Router();
//data carte
/**
 * @swagger
 * /map/getdata:
 *   get:
 *     description: Récupère les données de la carte pour un utilisateur standard.
 *     tags:
 *       - Carte
 *     responses:
 *       '200':
 *         description: Données récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 2
 *                   coords:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example: ["47.192193946170090", "6.510189482064481"]
 *                   imageUrl:
 *                     type: string
 *                     example: "restauration.jpg"
 *                   nomActivite:
 *                     type: string
 *                     example: "Restauration du Terroir"
 *                   description:
 *                     type: string
 *                     example: "Découvrez nos plats préparés avec des produits frais et locaux. Une vraie pause gourmande !"
 *                   imagePopup:
 *                     type: string
 *                     example: "https://res.cloudinary.com/daafudcay/image/upload/v1743730456/iconRestaration_ynr7zg.webp"
 *                   type_activite_id:
 *                     type: integer
 *                     example: 5
 *                   provider:
 *                     type: integer
 *                     example: 4
 *                   type_activite_label:
 *                     type: string
 *                     example: "réstoration"
 *       '500':
 *         description: Erreur serveur interne
 */
router.get('/getdata', mapController.getDataMap);


// Route pour récupérer les emplacement pour un admin
/**
 * @swagger
 * /map/getdata/admin/emplacement:
 *   get:
 *     description: Récupère les données de la carte pour un administrateur.
 *     tags:
 *       - Admin - Carte
 *     responses:
 *       '200':
 *         description: Données récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   coords:
 *                     type: object
 *                     properties:
 *                       lat:
 *                         type: number
 *                         example: 47.19231462111028
 *                       lng:
 *                         type: number
 *                         example: 6.510297778716847
 *       '500':
 *         description: Erreur serveur interne
 */
router.get('/getdata/admin/emplacement', mapController.getDataMapAdminEmplacment);


/**
 * @swagger
 * /map/getdata/admin/event:
 *   get:
 *     summary: Récupère tous les événements avec leurs types, providers et emplacements
 *     tags: [Admin - Carte]
 *     responses:
 *       200:
 *         description: Liste des événements avec leurs types, infos providers et emplacement
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 101
 *                   title:
 *                     type: string
 *                     example: "Festival du Terroir"
 *                   description:
 *                     type: string
 *                     example: "Un événement local avec des produits artisanaux."
 *                   imageUrl:
 *                     type: string
 *                     example: "https://example.com/image.jpg"
 *                   emplacement_id:
 *                     type: integer
 *                     example: 1
 *                   type:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 5
 *                       label:
 *                         type: string
 *                         example: "Culture"
 *                       image_url:
 *                         type: string
 *                         example: "https://example.com/type-image.jpg"
 *                   provider:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 4
 *                       firstName:
 *                         type: string
 *                         example: "Jean"
 *                       lastName:
 *                         type: string
 *                         example: "Dupont"
 *                       email:
 *                         type: string
 *                         example: "jean.dupont@example.com"
 *                   emplacement:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       coords:
 *                         type: array
 *                         items:
 *                           type: string
 *                         example: ["47.192314621110280", "6.510297778716847"]
 *       500:
 *         description: Erreur serveur
 */
router.get('/getdata/admin/event', mapController.getDataMapAdminEvent);



// Route pour définir l'activité sur un emplacement spécifique
/**
 * @swagger
 * /map/setActivity:
 *   post:
 *     summary: Gère le placement ou le retrait d’un événement sur un emplacement
 *     tags: [Admin - Carte]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventId
 *             properties:
 *               emplacementId:
 *                 type: integer
 *                 nullable: true
 *                 example: 14
 *                 description: |
 *                   ID de l'emplacement (optionnel : `null` pour retirer l'événement de son emplacement actuel).
 *               eventId:
 *                 type: integer
 *                 example: 25
 *                 description: ID de l’événement à placer ou retirer
 *     responses:
 *       200:
 *         description: Opération réussie
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     success:
 *                       type: boolean
 *                       example: true
 *                 message:
 *                   type: string
 *                   example: "Événement déplacé avec succès"
 *       400:
 *         description: Requête invalide (paramètres manquants ou incorrects)
 *       404:
 *         description: Ressource non trouvée (événement ou emplacement inexistant)
 *       500:
 *         description: Erreur serveur
 */
router.post('/setActivity', mapController.setActivitySurEmplacement);



// Route pour les emplacements occupés
/**
 * @swagger
 * /map/getdata/admin/emplacements-occupes:
 *   get:
 *     summary: Récupère les emplacements avec événement
 *     tags: [Admin - Carte]
 *     responses:
 *       200:
 *         description: Liste des emplacements occupés
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   coords:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example: ["47.192314621110280", "6.510297778716847"]
 *                   activite_id:
 *                     type: integer
 *                     example: 5
 *                   imageUrl:
 *                     type: string
 *                     example: "concours_labour.jpg"
 *                   nomActivite:
 *                     type: string
 *                     example: "Concours du Meilleur Laboureur"
 *                   type_activite_id:
 *                     type: integer
 *                     example: 3
 *                   description:
 *                     type: string
 *                     example: "Venez admirer les meilleurs laboureurs en action dans ce concours impressionnant !"
 *                   provider:
 *                     type: integer
 *                     example: 6
 *                   type_activite_label:
 *                     type: string
 *                     example: "Concours"
 *       500:
 *         description: Erreur serveur interne
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Erreur lors de la récupération des emplacements occupés"
 */

router.get('/getdata/admin/emplacements-occupes', mapController.getEmplacementsAvecEvents);


// Route pour retirer un événement de son emplacement
/**
 * @swagger
 * /map/remove-event/{eventId}:
 *   delete:
 *     summary: Retire un événement de son emplacement
 *     tags: [Admin - Carte]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         description: ID de l’événement à retirer
 *         schema:
 *           type: integer
 *           example: 25
 *     responses:
 *       200:
 *         description: Événement retiré avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *       404:
 *         description: Événement non trouvé
 *       500:
 *         description: Erreur serveur
 */
router.delete('/remove-event/:eventId', mapController.removeEventFromEmplacement);

// Dans ton routeur Express

/**
 * @swagger
 * /map/event/withoutEmplacement:
 *   get:
 *     summary: Récupère les événements sans emplacement
 *     tags: [Admin - Carte]
 *     responses:
 *       200:
 *         description: Liste des événements sans emplacement
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     description: Identifiant de l'événement
 *                     example: 9
 *                   titre:
 *                     type: string
 *                     description: Titre de l'événement
 *                     example: "Défi de Force des Tracteurs"
 *       500:
 *         description: Erreur serveur interne
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Message d'erreur détaillé
 *                   example: "Erreur lors de la récupération des événements"
 */

router.get('/event/withoutEmplacement', mapController.getEventsSansEmplacement);



module.exports = router;


