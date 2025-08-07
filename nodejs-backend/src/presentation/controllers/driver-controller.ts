import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import prisma from '../../infrastructure/database/prisma-client';
import { CustomError } from '../middleware/error-handler';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

export class DriverController {
  async getAllDrivers(req: Request, res: Response) {
    try {
      const drivers = await prisma.driver.findMany({
        include: {
          assignments: {
            include: {
              vehicle: true,
              route: true,
            },
          },
        },
      });

      res.json({
        success: true,
        data: drivers,
        count: drivers.length,
      });
    } catch (error) {
      throw error;
    }
  }

  async getDriverById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      const driver = await prisma.driver.findUnique({
        where: { id },
        include: {
          assignments: {
            include: {
              vehicle: true,
              route: true,
            },
          },
        },
      });

      if (!driver) {
        const error: CustomError = new Error('Driver not found');
        error.statusCode = 404;
        throw error;
      }

      res.json({
        success: true,
        data: driver,
      });
    } catch (error) {
      throw error;
    }
  }

  async createDriver(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const error: CustomError = new Error('Validation failed');
        error.statusCode = 400;
        throw error;
      }

      const driverData = req.body;
      
      const driver = await prisma.driver.create({
        data: driverData,
      });

      res.status(201).json({
        success: true,
        data: driver,
        message: 'Driver created successfully',
      });
    } catch (error) {
      throw error;
    }
  }

  async updateDriver(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const errors = validationResult(req);
      
      if (!errors.isEmpty()) {
        const error: CustomError = new Error('Validation failed');
        error.statusCode = 400;
        throw error;
      }

      const driver = await prisma.driver.update({
        where: { id },
        data: req.body,
      });

      res.json({
        success: true,
        data: driver,
        message: 'Driver updated successfully',
      });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
        const customError: CustomError = new Error('Driver not found');
        customError.statusCode = 404;
        throw customError;
      }
      throw error;
    }
  }

  async deleteDriver(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.driver.delete({
        where: { id },
      });

      res.json({
        success: true,
        message: 'Driver deleted successfully',
      });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
        const customError: CustomError = new Error('Driver not found');
        customError.statusCode = 404;
        throw customError;
      }
      throw error;
    }
  }
}