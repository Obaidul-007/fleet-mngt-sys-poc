import { Router } from 'express';
import { body } from 'express-validator';
import { RouteController } from '../controllers/route-controller';
import { asyncHandler } from '../middleware/error-handler';

const router = Router();
const routeController = new RouteController();

// Validation rules
const createRouteValidation = [
  body('name').notEmpty().withMessage('Route name is required'),
  body('startLocation').notEmpty().withMessage('Start location is required'),
  body('endLocation').notEmpty().withMessage('End location is required'),
  body('distance').isFloat({ min: 0 }).withMessage('Distance must be a positive number'),
  body('estimatedTime').isInt({ min: 1 }).withMessage('Estimated time must be a positive integer'),
];

/**
 * @swagger
 * components:
 *   schemas:
 *     Route:
 *       type: object
 *       required:
 *         - name
 *         - startLocation
 *         - endLocation
 *         - distance
 *         - estimatedTime
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         startLocation:
 *           type: string
 *         endLocation:
 *           type: string
 *         distance:
 *           type: number
 *         estimatedTime:
 *           type: integer
 *         status:
 *           type: string
 *           enum: [ACTIVE, INACTIVE, ARCHIVED]
 */

/**
 * @swagger
 * /api/routes:
 *   get:
 *     summary: Get all routes
 *     tags: [Routes]
 *     responses:
 *       200:
 *         description: List of routes
 */
router.get('/', asyncHandler(routeController.getAllRoutes.bind(routeController)));

/**
 * @swagger
 * /api/routes/{id}:
 *   get:
 *     summary: Get route by ID
 *     tags: [Routes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Route details
 *       404:  
 *         description: Route not found
 */
router.get('/:id', asyncHandler(routeController.getRouteById.bind(routeController)));

/**
 * @swagger
 * /api/routes:
 *   post:
 *     summary: Create a new route
 *     tags: [Routes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Route'
 *     responses:
 *       201:
 *         description: Route created successfully
 */
router.post('/', createRouteValidation, asyncHandler(routeController.createRoute.bind(routeController)));

/**
 * @swagger
 * /api/routes/{id}:
 *   put:
 *     summary: Update route
 *     tags: [Routes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Route updated successfully
 */
router.put('/:id', asyncHandler(routeController.updateRoute.bind(routeController)));

/**
 * @swagger
 * /api/routes/{id}:
 *   delete:
 *     summary: Delete route
 *     tags: [Routes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Route deleted successfully
 */
router.delete('/:id', asyncHandler(routeController.deleteRoute.bind(routeController)));

export default router;
