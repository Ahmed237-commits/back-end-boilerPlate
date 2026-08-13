/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management endpoints
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     description: Creates a new user account.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserRequest'
 *
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User created successfully
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       409:
 *         description: Email already exists
 */


/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get users
 *     description: Returns a paginated list of users with optional filtering, sorting and population.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: name
 *         required: false
 *         description: Filter users by name
 *         schema:
 *           type: string
 *           example: Ahmed
 *
 *       - in: query
 *         name: email
 *         required: false
 *         description: Filter users by email
 *         schema:
 *           type: string
 *           format: email
 *           example: ahmed@example.com
 *
 *       - in: query
 *         name: role
 *         required: false
 *         description: Filter users by role
 *         schema:
 *           type: string
 *           example: user
 *
 *       - in: query
 *         name: sortBy
 *         required: false
 *         description: Sort users by a specific field
 *         schema:
 *           type: string
 *           example: createdAt:desc
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         description: Number of users per page. Maximum is 100.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           example: 10
 *
 *       - in: query
 *         name: page
 *         required: false
 *         description: Page number
 *         schema:
 *           type: integer
 *           minimum: 1
 *           example: 1
 *
 *       - in: query
 *         name: populate
 *         required: false
 *         description: Fields to populate
 *         schema:
 *           type: string
 *
 *     responses:
 *       200:
 *         description: Users fetched successfully
 *
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */


/**
 * @swagger
 * /users/{userId}:
 *   get:
 *     summary: Get user by ID
 *     description: Returns a single user using their ID.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         description: User ID
 *         schema:
 *           type: string
 *           example: 64f1c2a8e123456789abcdef
 *
 *     responses:
 *       200:
 *         description: User found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User found
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 */


/**
 * @swagger
 * /users/{userId}:
 *   patch:
 *     summary: Update user
 *     description: Updates an existing user's information.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         description: User ID
 *         schema:
 *           type: string
 *           example: 64f1c2a8e123456789abcdef
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUserRequest'
 *
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User updated successfully
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 *       409:
 *         description: Email already exists
 */


/**
 * @swagger
 * /users/{userId}:
 *   delete:
 *     summary: Delete user
 *     description: Deletes an existing user by ID.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         description: User ID
 *         schema:
 *           type: string
 *           example: 64f1c2a8e123456789abcdef
 *
 *     responses:
 *       200:
 *         description: User deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User deleted successfully
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 */