const express = require("express");
const upload = require("../middlewares/uploadMiddleware");
const defileurController = require("../controllers/inscriptionDefiler.controller");
const passport = require("passport");
const { Defileur } = require("../models");
const {updateValidate} = require("../services/inscriptionDefiler.service"); // Ajoutez l'importation du modèle Defileur si nécessaire

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Defileur:
 *       type: object
 *       required:
 *         - user_id
 *         - tractor_brand
 *         - tractor_model
 *         - tractor_horsepower
 *       properties:
 *         user_id:
 *           type: integer
 *           description: ID of the user who owns the defileur
 *         tractor_brand:
 *           type: string
 *           description: Brand of the tractor
 *         tractor_model:
 *           type: string
 *           description: Model of the tractor
 *         tractor_horsepower:
 *           type: integer
 *           description: Horsepower of the tractor
 *         tractor_image:
 *           type: string
 *           description: URL of the tractor image (if provided)
 *         tractor_year:
 *           type: integer
 *           description: Year of the tractor
 *       example:
 *         user_id: 1
 *         tractor_brand: "John Deere"
 *         tractor_model: "JD 850"
 *         tractor_horsepower: 100
 *         tractor_image: "https://example.com/tractor-image.jpg"
 *         tractor_year: 2020
 */

/**
 * @swagger
 * /api/defileurs:
 *   post:
 *     summary: Create a new defileur
 *     description: Add a new defileur to the system
 *     tags:
 *      - defileur
 *     operationId: addDefileur
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Defileur'
 *     responses:
 *       200:
 *         description: Defileur created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Defileur'
 *       400:
 *         description: Invalid input or missing required fields
 *       500:
 *         description: Server error
 */
router.post("/", upload.single("tractor_image"), defileurController.addDefileur);

// Ajout de la route pour récupérer tous les defileurs
/**
 * @swagger
 * /api/defileurs:
 *   get:
 *     summary: Get all defileurs
 *     description: Retrieve all defileurs from the system
 *     tags:
 *       - defileur
 *     operationId: getAllDefileurs
 *     responses:
 *       200:
 *         description: Defileurs retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Defileur'
 *       500:
 *         description: Server error
 */
router.get('/', defileurController.getAllDefileurs);

/**
 * @swagger
 * /api/defileurs/type/{tractorBrand}:
 *   get:
 *     summary: Get all defileurs by tractor brand
 *     description: Retrieve all defileurs of a specific tractor brand
 *     tags:
 *       - defileur
 *     operationId: getDefileursByTractorBrand
 *     parameters:
 *       - name: tractorBrand
 *         in: path
 *         description: The tractor brand to filter defileurs by
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Defileurs retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Defileur'
 *       400:
 *         description: Missing or invalid tractor brand parameter
 *       404:
 *         description: No defileurs found for this tractor brand
 *       500:
 *         description: Server error
 */
router.get('/type/:tractorBrand', defileurController.getDefileursByTractorBrand);


/**
 * @swagger
 * /api/defileurs/user/{userId}:
 *   get:
 *     summary: Get all defileurs by user ID
 *     description: Retrieve all defileurs associated with a specific user
 *     tags:
 *       - defileur
 *     operationId: getDefileursByUserId
 *     parameters:
 *       - name: userId
 *         in: path
 *         description: The ID of the user to filter defileurs by
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Defileurs retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Defileur'
 *       400:
 *         description: Missing or invalid user ID parameter
 *       404:
 *         description: No defileurs found for this user
 *       500:
 *         description: Server error
 */
router.get('/user/:userId', defileurController.getDefileursByUserId);


/**
 * @swagger
 * /api/defileurs/{id}:
 *   delete:
 *     summary: Delete a defileur by ID
 *     description: Delete a specific defileur from the system
 *     tags:
 *       - defileur
 *     parameters:
 *       - name: id
 *         in: path
 *         description: ID of the defileur to delete
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Defileur deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Defileur deleted successfully"
 *       404:
 *         description: Defileur not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', defileurController.deleteDefileur);

// Vérifier si un utilisateur est déjà inscrit dans le défilé
router.get("/:user_id", async (req, res) => {
    const { user_id } = req.params;

    try {
        const defileur = await Defileur.findOne({ where: { user_id } });

        if (defileur) {
            return res.json({ error: 0, message: "Utilisateur déjà inscrit" });
        } else {
            return res.json({ error: 1, message: "Utilisateur non inscrit" });
        }
    } catch (error) {
        console.error("Erreur lors de la vérification de l'inscription :", error);
        return res.status(500).json({ error: 1, message: "Erreur serveur" });
    }
});

/**
 * @swagger
 * /api/defileurs/{id}:
 *   put:
 *     summary: Update a defileur's validation status
 *     description: Update the "validate" field of a defileur to true
 *     tags:
 *       - defileur
 *     parameters:
 *       - name: id
 *         in: path
 *         description: ID of the defileur to update
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Defileur updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Defileur'
 *       404:
 *         description: Defileur not found
 *       500:
 *         description: Server error
 */
router.put('/:id', async (req, res) => {
    try {
        const updatedDefileur = await updateValidate(req.params.id);
        if (!updatedDefileur) {
            return res.status(404).json({ message: 'Defileur non trouvé' });
        }
        res.status(200).json(updatedDefileur);
    } catch (err) {
        console.error('Erreur lors de la mise à jour de la validation :', err);
        res.status(500).json({ message: 'Erreur serveur' });
    }
});



module.exports = router;
