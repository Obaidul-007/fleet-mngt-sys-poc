import { Router } from 'express';
import { body, param } from 'express-validator';
import { DriverController } from '../controllers/driver-controller';
import { asyncHandler } from '../middleware/error-handler';

const router = Router();
const driverController = new DriverController();

// Validation rules
const createDriverValidation = [
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('licenseNumber').notEmpty().withMessage('License number is required'),
  body('licenseExpiry').isISO8601().withMessage('Valid license expiry date is required'),
];

/**
 * @swagger
 * components:
 *   schemas:
 *     Driver:
 *       type: object
 *       required:
 *         - firstName
 *         - lastName
 *         - email
 *         - phone
 *         - licenseNumber
 *         - licenseExpiry
 *       properties:
 *         id:
 *           type: string
 *         firstName:
 *           type: string
 *         lastName:
 *           type: string
 *         email:
 *           type: string
 *         phone:
 *           type: string
 *         licenseNumber:
 *           type: string
 *         licenseExpiry:
 *           type: string
 *           format: date-time
 *         status:
 *           type: string
 *           enum: [AVAILABLE, ON_DUTY, OFF_DUTY, SUSPENDED]
 */

/**
 * @swagger
 * /api/drivers:
 *   get:
 *     summary: Get all drivers
 *     tags: [Drivers]
 *     responses:
 *       200:
 *         description: List of drivers
 */
router.get('/', asyncHandler(driverController.getAllDrivers.bind(driverController)));

/**
 * @swagger
 * /api/drivers/{id}:
 *   get:
 *     summary: Get driver by ID
 *     tags: [Drivers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Driver details
 *       404:
 *         description: Driver not found
 */
router.get('/:id', asyncHandler(driverController.getDriverById.bind(driverController)));

/**
 * @swagger
 * /api/drivers:
 *   post:
 *     summary: Create a new driver
 *     tags: [Drivers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Driver'
 *     responses:
 *       201:
 *         description: Driver created successfully
 */
router.post('/', createDriverValidation, asyncHandler(driverController.createDriver.bind(driverController)));

/**
 * @swagger
 * /api/drivers/{id}:
 *   put:
 *     summary: Update driver
 *     tags: [Drivers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Driver updated successfully
 */
router.put('/:id', asyncHandler(driverController.updateDriver.bind(driverController)));

/**
 * @swagger
 * /api/drivers/{id}:
 *   delete:
 *     summary: Delete driver
 *     tags: [Drivers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Driver deleted successfully
 *       404:
 *         description: Driver not found
 */
router.delete('/:id', asyncHandler(driverController.deleteDriver.bind(driverController)));

export default router;
