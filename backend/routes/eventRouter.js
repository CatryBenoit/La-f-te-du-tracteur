const express = require('express');
const eventController = require('../controllers/eventController');
const passport = require("passport");
const checkRole = require('../middlewares/checkRole.middleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: event
 *   description: API for managing events and event dates
 */

/**
 * @swagger
 * /events/register:
 *   post:
 *     summary: Register a user for an event
 *     description: Register a user to attend an event
 *     tags: [event]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - clientId
 *               - eventDateId
 *             properties:
 *               clientId:
 *                 type: integer
 *                 description: The user ID who is registering
 *               eventDateId:
 *                 type: integer
 *                 description: The event date ID to register for
 *             example:
 *               clientId: 0
 *               eventDateId: 1
 *     responses:
 *       200:
 *         description: User successfully registered for the event
 *       400:
 *         description: Invalid input or missing required fields
 *       404:
 *         description: Event or date not found
 *       500:
 *         description: Server error
 */
router.post('/register', eventController.registerEvent);

/**
 * @swagger
 * /events/register/{id}:
 *   delete:
 *     summary: Cancel registration for an event
 *     description: Cancel a user's registration for an event
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the registration to cancel
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Registration canceled successfully
 *       404:
 *         description: Registration not found
 *       500:
 *         description: Server error
 */
router.delete('/register/:id', eventController.cancelRegistration);

/**
 * @swagger
 * /events/dates/{eventId}:
 *   post:
 *     summary: Add a date to an event
 *     description: Add a new date for a specific event
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         description: ID of the event to which the date will be added
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - startTime
 *               - endTime
 *             properties:
 *               startTime:
 *                 type: string
 *                 format: date-time
 *                 description: The start time of the event
 *               endTime:
 *                 type: string
 *                 format: date-time
 *                 description: The end time of the event
 *             example:
 *               startTime: "2025-01-12T10:00:00Z"
 *               endTime: "2025-01-12T12:00:00Z"
 *     responses:
 *       200:
 *         description: Date added successfully
 *       400:
 *         description: Invalid input or missing required fields
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */
router.post('/dates', passport.authenticate('jwt', {session: false}), checkRole([2]), eventController.addEventDate);

/**
 * @swagger
 * /events/dates/{dateId}:
 *   put:
 *     summary: Update a date of an event
 *     description: Update the date and time of a specific event
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: dateId
 *         required: true
 *         description: ID of the event date to update
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventDate
 *             properties:
 *               eventDate:
 *                 type: string
 *                 format: date
 *                 description: The new date of the event
 *             example:
 *               eventDate: "2025-01-12"
 *     responses:
 *       200:
 *         description: Event date updated successfully
 *       400:
 *         description: Invalid input or missing required fields
 *       404:
 *         description: Event date not found
 *       500:
 *         description: Server error
 */
router.put('/dates/:dateId', eventController.updateEventDate);

/**
 * @swagger
 * /events/dates/{dateId}:
 *   delete:
 *     summary: Delete a date of an event
 *     description: Delete a specific event date
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: dateId
 *         required: true
 *         description: ID of the event date to delete
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Event date deleted successfully
 *       404:
 *         description: Event date not found
 *       500:
 *         description: Server error
 */
router.delete('/dates/:id', passport.authenticate('jwt', {session: false}), checkRole([2]), eventController.deleteEventDate);

/**
 * @swagger
 * /events:
 *   post:
 *     summary: Create a new event
 *     description: Add a new event to the system
 *     tags: [event]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *                 description: The title of the event
 *               description:
 *                 type: string
 *                 description: The description of the event
 *             example:
 *               title: New Event
 *               description: Description of the new event
 *     responses:
 *       200:
 *         description: Event created successfully
 *       400:
 *         description: Invalid input or missing required fields
 *       500:
 *         description: Server error
 */
router.post('/', passport.authenticate('jwt', {session: false}), checkRole([2]), upload.single('image'), eventController.createEvent);

/**
 * @swagger
 * /events/planning/{id}:
 *   get:
 *     summary: Load planning for a user
 *     description: Retrieve the planning for a specific user
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the user
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Planning loaded successfully
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.get('/planning/:id', passport.authenticate('jwt', {session: false}), eventController.loadPlanning);

/**
 * @swagger
 * /events/provider/{id}:
 *   get:
 *     summary: Get provider details
 *     description: Retrieve details of a specific provider
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the provider
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Provider details retrieved successfully
 *       404:
 *         description: Provider not found
 *       500:
 *         description: Server error
 */
router.get('/provider/:id', eventController.getProvider);

/**
 * @swagger
 * /events/providers:
 *   get:
 *     summary: Get all providers
 *     description: Retrieve a list of all providers
 *     tags: [event]
 *     responses:
 *       200:
 *         description: List of providers retrieved successfully
 *       500:
 *         description: Server error
 */
router.get('/providers', eventController.getProviders);

/**
 * @swagger
 * /events/data:
 *   get:
 *     summary: Get events data
 *     description: Retrieve data for all events
 *     tags: [event]
 *     responses:
 *       200:
 *         description: Events data retrieved successfully
 *       404:
 *         description: Events not found
 *       500:
 *         description: Server error
 */
router.get('/data', passport.authenticate('jwt', {session: false}), checkRole([3]), eventController.getEventsData);

/**
 * @swagger
 * /events/participants:
 *   get:
 *     summary: Get participants
 *     description: Retrieve a list of all participants
 *     tags: [event]
 *     responses:
 *       200:
 *         description: List of participants retrieved successfully
 *       404:
 *         description: Participants not found
 *       500:
 *         description: Server error
 */
router.get('/participants', eventController.getParticipants);

/**
 * @swagger
 * /events/{id}:
 *   get:
 *     summary: Get provider events
 *     description: Retrieve events for a specific provider
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the provider
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Provider events retrieved successfully
 *       404:
 *         description: Provider not found
 *       500:
 *         description: Server error
 */
router.get('/:id', eventController.getProviderEvents);

/**
 * @swagger
 * /events/counter/{id}:
 *   get:
 *     summary: Get counter value
 *     description: Retrieve the counter value for a specific provider
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the provider
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Counter value retrieved successfully
 *       404:
 *         description: Provider not found
 *       500:
 *         description: Server error
 */
router.get('/counter/:id', eventController.getCounter);

/**
 * @swagger
 * /events/counter/{id}:
 *   post:
 *     summary: Increase counter value
 *     description: Increase the counter value for a specific provider
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the provider
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Counter value increased successfully
 *       404:
 *         description: Provider not found
 *       500:
 *         description: Server error
 */
router.post('/counter/:id', eventController.increaseCounter);

/**
 * @swagger
 * /events/{id}:
 *   put:
 *     summary: Update an existing event
 *     description: Update the details of an existing event
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the event to update
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *                 description: The title of the event
 *               description:
 *                 type: string
 *                 description: The description of the event
 *             example:
 *               title: Updated Event
 *               description: Updated description of the event
 *     responses:
 *       200:
 *         description: Event updated successfully
 *       400:
 *         description: Invalid input or missing required fields
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */
router.put('/:id', eventController.updateEvent);

/**
 * @swagger
 * /events/{id}:
 *   delete:
 *     summary: Delete an event
 *     description: Delete an event from the system
 *     tags: [event]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the event to delete
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Event deleted successfully
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', passport.authenticate('jwt', {session: false}), checkRole([2]), eventController.deleteEvent);

module.exports = router;
