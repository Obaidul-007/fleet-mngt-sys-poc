import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import prisma from '../../infrastructure/database/prisma-client';
import { CustomError } from '../middleware/error-handler';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

export class MaintenanceController {
  async getAllMaintenanceRecords(req: Request, res: Response) {
    try {
      const maintenanceRecords = await prisma.maintenanceRecord.findMany({
        include: {
          vehicle: true,
        },
        orderBy: {
          scheduledDate: 'desc',
        },
      });

      res.json({
        success: true,
        data: maintenanceRecords,
        count: maintenanceRecords.length,
      });
    } catch (error) {
      throw error;
    }
  }

  async getMaintenanceRecordById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      const maintenanceRecord = await prisma.maintenanceRecord.findUnique({
        where: { id },
        include: {
          vehicle: true,
        },
      });

      if (!maintenanceRecord) {
        const error: CustomError = new Error('Maintenance record not found');
        error.statusCode = 404;
        throw error;
      }

      res.json({
        success: true,
        data: maintenanceRecord,
      });
    } catch (error) {
      throw error;
    }
  }

  async createMaintenanceRecord(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const error: CustomError = new Error('Validation failed');
        error.statusCode = 400;
        throw error;
      }

      const maintenanceData = req.body;
      
      const maintenanceRecord = await prisma.maintenanceRecord.create({
        data: maintenanceData,
        include: {
          vehicle: true,
        },
      });

      res.status(201).json({
        success: true,
        data: maintenanceRecord,
        message: 'Maintenance record created successfully',
      });
    } catch (error) {
      throw error;
    }
  }

  async updateMaintenanceRecord(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const errors = validationResult(req);
      
      if (!errors.isEmpty()) {
        const error: CustomError = new Error('Validation failed');
        error.statusCode = 400;
        throw error;
      }

      const maintenanceRecord = await prisma.maintenanceRecord.update({
        where: { id },
        data: req.body,
        include: {
          vehicle: true,
        },
      });

      res.json({
        success: true,
        data: maintenanceRecord,
        message: 'Maintenance record updated successfully',
      });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
        const customError: CustomError = new Error('Maintenance record not found');
        customError.statusCode = 404;
        throw customError;
      }
      throw error;
    }
  }

  async deleteMaintenanceRecord(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.maintenanceRecord.delete({
        where: { id },
      });

      res.json({
        success: true,
        message: 'Maintenance record deleted successfully',
      });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
        const customError: CustomError = new Error('Maintenance record not found');
        customError.statusCode = 404;
        throw customError;
      }
      throw error;
    }
  }
}