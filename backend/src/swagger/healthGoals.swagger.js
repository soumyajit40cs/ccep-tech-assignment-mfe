/**
 * @swagger
 * /health-goals:
 *   get:
 *     summary: Get all health goals
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of health goals
 *       400:
 *         description: Invalid query parameters
 */

/**
 * @swagger
 * /health-goals/{id}:
 *   get:
 *     summary: Get a specific health goal by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Health goal found
 *       404:
 *         description: Health goal not found
 */

/**
 * @swagger
 * /health-goals:
 *   post:
 *     summary: Create a new health goal
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               category:
 *                 type: string
 *               targetValue:
 *                 type: number
 *               unit:
 *                 type: string
 *               startDate:
 *                 type: string
 *               endDate:
 *                 type: string
 *               priority:
 *                 type: string
 *               status:
 *                 type: string
 *     responses:
 *       201:
 *         description: Health goal created successfully
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /health-goals/{id}:
 *   put:
 *     summary: Update a health goal (full update)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Health goal updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Health goal not found
 */

/**
 * @swagger
 * /health-goals/{id}:
 *   patch:
 *     summary: Partially update a health goal
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Health goal updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Health goal not found
 */

/**
 * @swagger
 * /health-goals/{id}:
 *   delete:
 *     summary: Delete a health goal
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Health goal deleted successfully
 *       404:
 *         description: Health goal not found
 */

/**
 * @swagger
 * /health-goals/stats/summary:
 *   get:
 *     summary: Get statistics about health goals
 *     responses:
 *       200:
 *         description: Statistics summary
 */