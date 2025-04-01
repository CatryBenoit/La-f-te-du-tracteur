const express = require("express");
const upload = require("../middlewares/uploadMiddleware");
const productController = require("../controllers/productController");
const passport = require("passport");
const userController = require("../controllers/user.controller");

const router = express.Router();

router.post("/", upload.single("image"), productController.addProduct);


/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - description
 *         - price
 *         - stock
 *         - type
 *         - provider_id
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the product
 *         description:
 *           type: string
 *           description: Description of the product
 *         price:
 *           type: number
 *           format: float
 *           description: Price of the product
 *         stock:
 *           type: integer
 *           description: Quantity of the product in stock
 *         type:
 *           type: integer
 *           description: Type of the product
 *         provider_id:
 *           type: integer
 *           description: ID of the provider who supplies the product
 *       example:
 *         name: "Laptop ASUS ROG"
 *         description: "Gaming laptop with RTX 4070 and Intel i9 processor"
 *         price: 1999.99
 *         stock: 15
 *         type: 1
 *         provider_id: 2
 */

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     description: Add a new product to the system
 *     tags:
 *      - product
 *     operationId: addProduct
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       200:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Invalid input or missing required fields
 *       500:
 *         description: Server error
 */
router.post('/', upload.single('image'), productController.addProduct);
/**
 * @swagger
 * /api/products/type/{type}:
 *   get:
 *     summary: Get all products by type
 *     description: Retrieve all products of a specific type
 *     tags:
 *       - product
 *     operationId: getProductsByType
 *     parameters:
 *       - name: type
 *         in: path
 *         description: The type of the products to retrieve
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       400:
 *         description: Missing or invalid type parameter
 *       404:
 *         description: No products found for this type
 *       500:
 *         description: Server error
 */
router.get('/type/:type', productController.getProductsByType);

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Supprime un produit par son ID
 *     description: Supprime un produit spécifique de la base de données.
 *     tags:
 *       - product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID du produit à supprimer
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Produit supprimé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Product deleted successfully"
 *       404:
 *         description: Produit non trouvé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Product not found"
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Failed to delete product"
 */

router.delete('/:id', productController.deleteProduct);


/**
 * @swagger
 * /api/products/provider/{id}:
 *   get:
 *     summary: Get all products by provider Id
 *     description: Retrieve all products of a specific provider
 *     tags:
 *       - product
 *     operationId: getProductsByProviderId
 *     parameters:
 *       - name: id
 *         in: path
 *         description: The id of the provider of the products to retrieve
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       400:
 *         description: Missing or invalid type parameter
 *       404:
 *         description: No products found for this type
 *       500:
 *         description: Server error
 */

router.get('/provider/:providerId', productController.getProductsByProviderId);

module.exports = router;
