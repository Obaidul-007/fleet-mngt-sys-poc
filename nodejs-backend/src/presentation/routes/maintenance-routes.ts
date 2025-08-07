import { Router } from 'express';
import { body } from 'express-validator';
import { MaintenanceController } from '../controllers/maintenance-controller';
import { asyncHandler } from '../middleware/error-handler';

const router = Router();
const maintenanceController = new MaintenanceController();

// Validation rules
const createMaintenanceValidation = [
  body('vehicleId').notEmpty().withMessage('Vehicle ID is required'),
  body('type').isIn(['ROUTINE', 'REPAIR', 'INSPECTION', 'EMERGENCY']).withMessage('Invalid maintenance type'),
  body('description').notEmpty().withMessage('Description is required'),
  body('cost').isFloat({ min: 0 }).withMessage('Cost must be a positive number'),
  body('scheduledDate').isISO8601().withMessage('Valid scheduled date is required'),
];

/**
 * @swagger
 * components:
 *   schemas:
 *     MaintenanceRecord:
 *       type: object
 *       required:
 *         - vehicleId
 *         - type
 *         - description
 *         - cost
 *         - scheduledDate
 *       properties:
 *         id:
 *           type: string
 *         vehicleId:
 *           type: string
 *         type:
 *           type: string
 *           enum: [ROUTINE, REPAIR, INSPECTION, EMERGENCY]
 *         description:
 *           type: string
 *         cost:
 *           type: number
 *         scheduledDate:
 *           type: string
 *           format: date-time
 *         completedDate:
 *           type: string
 *           format: date-time
 *         status:
 *           type: string
 *           enum: [SCHEDULED, IN_PROGRESS, COMPLETED, CANCELLED]
 */

/**
 * @swagger
 * /api/maintenance:
 *   get:
 *     summary: Get all maintenance records
 *     tags: [Maintenance]
 *     responses:
 *       200:
 *         description: List of maintenance records
 */
router.get('/', asyncHandler(maintenanceController.getAllMaintenanceRecords.bind(maintenanceController)));

/**
 * @swagger
 * /api/maintenance/{id}:
 *   get:
 *     summary: Get maintenance record by ID
 *     tags: [Maintenance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Maintenance record details
 *       404:
 *         description: Maintenance record not found
 */
router.get('/:id', asyncHandler(maintenanceController.getMaintenanceRecordById.bind(maintenanceController)));

/**
 * @swagger
 * /api/maintenance:
 *   post:
 *     summary: Create a new maintenance record
 *     tags: [Maintenance]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MaintenanceRecord'
 *     responses:
 *       201:
 *         description: Maintenance record created successfully
 */
router.post('/', createMaintenanceValidation, asyncHandler(maintenanceController.createMaintenanceRecord.bind(maintenanceController)));

/**
 * @swagger
 * /api/maintenance/{id}:
 *   put:
 *     summary: Update maintenance record
 *     tags: [Maintenance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Maintenance record updated successfully
 */
router.put('/:id', asyncHandler(maintenanceController.updateMaintenanceRecord.bind(maintenanceController)));

/**
 * @swagger
 * /api/maintenance/{id}:
 *   delete:
 *     summary: Delete maintenance record
 *     tags: [Maintenance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Maintenance record deleted successfully
 */
router.delete('/:id', asyncHandler(maintenanceController.deleteMaintenanceRecord.bind(maintenanceController)));

export default router;
