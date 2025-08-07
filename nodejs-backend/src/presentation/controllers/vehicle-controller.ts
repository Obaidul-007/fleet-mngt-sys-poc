import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import prisma from '../../infrastructure/database/prisma-client';
import { CustomError } from '../middleware/error-handler';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

export class VehicleController {
  async getAllVehicles(req: Request, res: Response) {
    try {
      const vehicles = await prisma.vehicle.findMany({
        include: {
          assignments: {
            include: {
              driver: true,
              route: true,
            },
          },
          maintenanceRecords: true,
        },
      });

      res.json({
        success: true,
        data: vehicles,
        count: vehicles.length,
      });
    } catch (error) {
      throw error;
    }
  }

  async getVehicleById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      const vehicle = await prisma.vehicle.findUnique({
        where: { id },
        include: {
          assignments: {
            include: {
              driver: true,
              route: true,
            },
          },
          maintenanceRecords: true,
        },
      });

      if (!vehicle) {
        const error: CustomError = new Error('Vehicle not found');
        error.statusCode = 404;
        throw error;
      }

      res.json({
        success: true,
        data: vehicle,
      });
    } catch (error) {
      throw error;
    }
  }

  async createVehicle(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const error: CustomError = new Error('Validation failed');
        error.statusCode = 400;
        throw error;
      }

      const vehicleData = req.body;
      
      const vehicle = await prisma.vehicle.create({
        data: vehicleData,
      });

      res.status(201).json({
        success: true,
        data: vehicle,
        message: 'Vehicle created successfully',
      });
    } catch (error) {
      throw error;
    }
  }

  async updateVehicle(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const errors = validationResult(req);
      
      if (!errors.isEmpty()) {
        const error: CustomError = new Error('Validation failed');
        error.statusCode = 400;
        throw error;
      }

      const vehicle = await prisma.vehicle.update({
        where: { id },
        data: req.body,
      });

      res.json({
        success: true,
        data: vehicle,
        message: 'Vehicle updated successfully',
      });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
        const customError: CustomError = new Error('Vehicle not found');
        customError.statusCode = 404;
        throw customError;
      }
      throw error;
    }
  }

  async deleteVehicle(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.vehicle.delete({
        where: { id },
      });

      res.json({
        success: true,
        message: 'Vehicle deleted successfully',
      });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
        const customError: CustomError = new Error('Vehicle not found');
        customError.statusCode = 404;
        throw customError;
      }
      throw error;
    }
  }
}