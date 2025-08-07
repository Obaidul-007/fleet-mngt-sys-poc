import { Router } from 'express';
import { body, param } from 'express-validator';
import { VehicleController } from '../controllers/vehicle-controller';
import { asyncHandler } from '../middleware/error-handler';

const router = Router();
const vehicleController = new VehicleController();

// Validation rules
const createVehicleValidation = [
  body('make').notEmpty().withMessage('Make is required'),
  body('model').notEmpty().withMessage('Model is required'),
  body('year').isInt({ min: 1900, max: new Date().getFullYear() + 1 }).withMessage('Invalid year'),
  body('licensePlate').notEmpty().withMessage('License plate is required'),
  body('vin').notEmpty().withMessage('VIN is required'),
  body('mileage').optional().isInt({ min: 0 }).withMessage('Mileage must be a positive number'),
];

const updateVehicleValidation = [
  param('id').notEmpty().withMessage('Vehicle ID is required'),
  body('make').optional().notEmpty().withMessage('Make cannot be empty'),
  body('model').optional().notEmpty().withMessage('Model cannot be empty'),
  body('year').optional().isInt({ min: 1900, max: new Date().getFullYear() + 1 }).withMessage('Invalid year'),
  body('mileage').optional().isInt({ min: 0 }).withMessage('Mileage must be a positive number'),
];

/**
 * @swagger
 * components:
 *   schemas:
 *     Vehicle:
 *       type: object
 *       required:
 *         - make
 *         - model
 *         - year
 *         - licensePlate
 *         - vin
 *       properties:
 *         id:
 *           type: string
 *           description: Unique identifier for the vehicle
 *         make:
 *           type: string
 *           description: Vehicle manufacturer
 *         model:
 *           type: string
 *           description: Vehicle model
 *         year:
 *           type: integer
 *           description: Manufacturing year
 *         licensePlate:
 *           type: string
 *           description: Vehicle license plate number
 *         vin:
 *           type: string
 *           description: Vehicle identification number
 *         color:
 *           type: string
 *           description: Vehicle color
 *         mileage:
 *           type: integer
 *           description: Current mileage
 *         status:
 *           type: string
 *           enum: [AVAILABLE, IN_USE, MAINTENANCE, OUT_OF_SERVICE]
 *           description: Vehicle status
 */

/**
 * @swagger
 * /api/vehicles:
 *   get:
 *     summary: Get all vehicles
 *     tags: [Vehicles]
 *     responses:
 *       200:
 *         description: List of vehicles
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Vehicle'
 *                 count:
 *                   type: integer
 */
router.get('/', asyncHandler(vehicleController.getAllVehicles.bind(vehicleController)));

/**
 * @swagger
 * /api/vehicles/{id}:
 *   get:
 *     summary: Get vehicle by ID
 *     tags: [Vehicles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Vehicle details
 *       404:
 *         description: Vehicle not found
 */
router.get('/:id', asyncHandler(vehicleController.getVehicleById.bind(vehicleController)));

/**
 * @swagger
 * /api/vehicles:
 *   post:
 *     summary: Create a new vehicle
 *     tags: [Vehicles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Vehicle'
 *     responses:
 *       201:
 *         description: Vehicle created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', createVehicleValidation, asyncHandler(vehicleController.createVehicle.bind(vehicleController)));

/**
 * @swagger
 * /api/vehicles/{id}:
 *   put:
 *     summary: Update vehicle
 *     tags: [Vehicles]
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
 *             $ref: '#/components/schemas/Vehicle'
 *     responses:
 *       200:
 *         description: Vehicle updated successfully
 *       404:
 *         description: Vehicle not found
 */
router.put('/:id', updateVehicleValidation, asyncHandler(vehicleController.updateVehicle.bind(vehicleController)));

/**
 * @swagger
 * /api/vehicles/{id}:
 *   delete:
 *     summary: Delete vehicle
 *     tags: [Vehicles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Vehicle deleted successfully
 *       404:
 *         description: Vehicle not found
 */
router.delete('/:id', asyncHandler(vehicleController.deleteVehicle.bind(vehicleController)));

export default router;
