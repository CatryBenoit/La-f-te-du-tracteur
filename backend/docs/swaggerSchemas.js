/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - firstName
 *         - lastName
 *         - emailId
 *         - password
 *         - userTypeId
 *       properties:
 *         id:
 *           type: integer
 *           description: unique id for the user
 *         firstName:
 *           type: string
 *           description: first name of the user
 *         lastName:
 *           type: string
 *           description: last name of the user
 *         emailId:
 *           type: string
 *           format: email
 *           description: email of the user
 *         password:
 *           type: string
 *           description: password of the user
 *         userTypeId:
 *           type: integer
 *           description: user type id of the user
 *       example:
 *         id: 1
 *         firstName: "John"
 *         lastName: "Doe"
 *         emailId: "johndoe@example.com"
 *         password: "$2a$10$hash"
 *         userTypeId: 2
 *
 *
 *     UserType:
 *       type: object
 *       required:
 *         - id
 *         - type
 *       properties:
 *         id:
 *           type: integer
 *           description: unique id for the user type
 *         type:
 *           type: string
 *           description: type of the user
 *       example:
 *         id: 1
 *         type: "public"
 */
