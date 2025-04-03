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
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: "T-shirt"
 *         description:
 *           type: string
 *           example: "100% coton"
 *         price:
 *           type: number
 *           format: float
 *           example: 19.99
 *         stock:
 *           type: integer
 *           example: 50
 *         type:
 *           type: integer
 *           example: 1
 *         provider_id:
 *           type: integer
 *           example: 2
 *         image_path:
 *           type: string
 *           example: "https://res.cloudinary.com/dh1jymwrh/image/upload/v1743534994/VALTRA1053-zoom_lo1vcu.jpg"
 *         created_at:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /products:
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
 * /products/type/{type}:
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
 * /products/{id}:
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
 * /products/provider/{id}:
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

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update an existing product
 *     description: Update product details by ID (supports partial updates)
 *     tags:
 *       - product
 *     operationId: updateProduct
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the product to update
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "T-shirt premium"
 *               description:
 *                 type: string
 *                 example: "Nouveau design 2024"
 *               price:
 *                 type: number
 *                 format: float
 *                 example: 29.99
 *               stock:
 *                 type: integer
 *                 example: 100
 *               type:
 *                 type: integer
 *                 example: 1
 *               provider_id:
 *                 type: integer
 *                 example: 5
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Product updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Invalid ID or missing all updatable fields
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error (Cloudinary or database)
 */
router.put('/:id', upload.single('image'), productController.updateProduct);



const productController = require('../controllers/productController');

// Route pour créer un produit et test pour les trad
router.post('/products', productController.createProduct);



module.exports = router;
