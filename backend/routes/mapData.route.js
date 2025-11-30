const express = require('express');
const mapController = require('../controllers/mapData.controller');

const router = express.Router();

// Map data for standard users
/**
 * @swagger
 * /map/getdata:
 *   get:
 *     summary: Get map data for standard users
 *     description: Retrieves all map locations with their associated activities
 *     tags: [Map]
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/MapLocation'
 *       500:
 *         description: Internal server error
 */
router.get('/getdata', mapController.getDataMap);

// Admin endpoints
/**
 * @swagger
 * /map/getdata/admin/emplacement:
 *   get:
 *     summary: Get all locations (admin only)
 *     description: Retrieves all available map locations for administration
 *     tags: [Admin - Map]
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/MapLocationBasic'
 *       500:
 *         description: Internal server error
 */
router.get('/getdata/admin/emplacement', mapController.getDataMapAdminEmplacment);

/**
 * @swagger
 * /map/getdata/admin/event:
 *   get:
 *     summary: Get all events with details (admin only)
 *     description: Retrieves all events with their types, providers and locations
 *     tags: [Admin - Map]
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/EventWithDetails'
 *       500:
 *         description: Internal server error
 */
router.get('/getdata/admin/event', mapController.getDataMapAdminEvent);

/**
 * @swagger
 * /map/getdata/admin/emplacements-occupes:
 *   get:
 *     summary: Get occupied locations (admin only)
 *     description: Retrieves all locations that currently have an event assigned
 *     tags: [Admin - Map]
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/OccupiedLocation'
 *       500:
 *         description: Internal server error
 */
router.get('/getdata/admin/emplacements-occupes', mapController.getEmplacementsAvecEvents);

/**
 * @swagger
 * /map/event/withoutEmplacement:
 *   get:
 *     summary: Get events without location (admin only)
 *     description: Retrieves all events that don't have a location assigned
 *     tags: [Admin - Map]
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/EventBasic'
 *       500:
 *         description: Internal server error
 */
router.get('/event/withoutEmplacement', mapController.getEventsSansEmplacement);

/**
 * @swagger
 * /map/setActivity:
 *   post:
 *     summary: Assign or remove event from location (admin only)
 *     description: Assigns an event to a location or removes it if locationId is null
 *     tags: [Admin - Map]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SetActivityRequest'
 *     responses:
 *       200:
 *         description: Operation successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Invalid request
 *       404:
 *         description: Resource not found
 *       500:
 *         description: Internal server error
 */
router.post('/setActivity', mapController.setActivitySurEmplacement);

/**
 * @swagger
 * /map/remove-event/{eventId}:
 *   delete:
 *     summary: Remove event from location (admin only)
 *     description: Removes the specified event from its current location
 *     tags: [Admin - Map]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the event to remove
 *     responses:
 *       200:
 *         description: Operation successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       404:
 *         description: Event not found
 *       500:
 *         description: Internal server error
 */
router.delete('/remove-event/:eventId', mapController.removeEventFromEmplacement);

// Swagger components
/**
 * @swagger
 * components:
 *   schemas:
 *     MapLocation:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 2
 *         coords:
 *           type: array
 *           items:
 *             type: string
 *           example: ["47.192193946170090", "6.510189482064481"]
 *         imageUrl:
 *           type: string
 *           example: "restauration.jpg"
 *         nomActivite:
 *           type: string
 *           example: "Local Cuisine"
 *         description:
 *           type: string
 *           example: "Discover our dishes prepared with fresh local products"
 *         imagePopup:
 *           type: string
 *           example: "https://example.com/image.webp"
 *         type_activite_id:
 *           type: integer
 *           example: 5
 *         provider:
 *           type: integer
 *           example: 4
 *         type_activite_label:
 *           type: string
 *           example: "food"
 *
 *     MapLocationBasic:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         coords:
 *           type: object
 *           properties:
 *             lat:
 *               type: number
 *               example: 47.19231462111028
 *             lng:
 *               type: number
 *               example: 6.510297778716847
 *
 *     EventWithDetails:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 101
 *         title:
 *           type: string
 *           example: "Local Festival"
 *         description:
 *           type: string
 *           example: "A local event with artisanal products"
 *         imageUrl:
 *           type: string
 *           example: "https://example.com/image.jpg"
 *         emplacement_id:
 *           type: integer
 *           example: 1
 *         type:
 *           type: object
 *           properties:
 *             id:
 *               type: integer
 *               example: 5
 *             label:
 *               type: string
 *               example: "Culture"
 *             image_url:
 *               type: string
 *               example: "https://example.com/type-image.jpg"
 *         provider:
 *           type: object
 *           properties:
 *             id:
 *               type: integer
 *               example: 4
 *             firstName:
 *               type: string
 *               example: "John"
 *             lastName:
 *               type: string
 *               example: "Doe"
 *             email:
 *               type: string
 *               example: "john.doe@example.com"
 *         emplacement:
 *           type: object
 *           properties:
 *             id:
 *               type: integer
 *               example: 1
 *             coords:
 *               type: array
 *               items:
 *                 type: string
 *               example: ["47.192314621110280", "6.510297778716847"]
 *
 *     OccupiedLocation:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         coords:
 *           type: array
 *           items:
 *             type: string
 *           example: ["47.192314621110280", "6.510297778716847"]
 *         activite_id:
 *           type: integer
 *           example: 5
 *         imageUrl:
 *           type: string
 *           example: "event_image.jpg"
 *         nomActivite:
 *           type: string
 *           example: "Tractor Challenge"
 *         type_activite_id:
 *           type: integer
 *           example: 3
 *         description:
 *           type: string
 *           example: "Come see the best tractor operators in action!"
 *         provider:
 *           type: integer
 *           example: 6
 *         type_activite_label:
 *           type: string
 *           example: "Contest"
 *
 *     EventBasic:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 9
 *         titre:
 *           type: string
 *           example: "Tractor Strength Challenge"
 *
 *     SetActivityRequest:
 *       type: object
 *       required:
 *         - eventId
 *       properties:
 *         emplacementId:
 *           type: integer
 *           nullable: true
 *           example: 14
 *           description: Location ID (null to remove from current location)
 *         eventId:
 *           type: integer
 *           example: 25
 *           description: Event ID to place or remove
 *
 *     SuccessResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           type: object
 *           properties:
 *             success:
 *               type: boolean
 *               example: true
 *         message:
 *           type: string
 *           example: "Operation completed successfully"
 */

module.exports = router;