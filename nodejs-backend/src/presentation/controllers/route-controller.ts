import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import prisma from '../../infrastructure/database/prisma-client';
import { CustomError } from '../middleware/error-handler';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

export class RouteController {
  async getAllRoutes(req: Request, res: Response) {
    try {
      const routes = await prisma.route.findMany({
        include: {
          assignments: {
            include: {
              vehicle: true,
              driver: true,
            },
          },
        },
      });

      res.json({
        success: true,
        data: routes,
        count: routes.length,
      });
    } catch (error) {
      throw error;
    }
  }

  async getRouteById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      const route = await prisma.route.findUnique({
        where: { id },
        include: {
          assignments: {
            include: {
              vehicle: true,
              driver: true,
            },
          },
        },
      });

      if (!route) {
        const error: CustomError = new Error('Route not found');
        error.statusCode = 404;
        throw error;
      }

      res.json({
        success: true,
        data: route,
      });
    } catch (error) {
      throw error;
    }
  }

  async createRoute(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const error: CustomError = new Error('Validation failed');
        error.statusCode = 400;
        throw error;
      }

      const routeData = req.body;
      
      const route = await prisma.route.create({
        data: routeData,
      });

      res.status(201).json({
        success: true,
        data: route,
        message: 'Route created successfully',
      });
    } catch (error) {
      throw error;
    }
  }

  async updateRoute(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const errors = validationResult(req);
      
      if (!errors.isEmpty()) {
        const error: CustomError = new Error('Validation failed');
        error.statusCode = 400;
        throw error;
      }

      const route = await prisma.route.update({
        where: { id },
        data: req.body,
      });

      res.json({
        success: true,
        data: route,
        message: 'Route updated successfully',
      });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
        const customError: CustomError = new Error('Route not found');
        customError.statusCode = 404;
        throw customError;
      }
      throw error;
    }
  }

  async deleteRoute(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.route.delete({
        where: { id },
      });

      res.json({
        success: true,
        message: 'Route deleted successfully',
      });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
        const customError: CustomError = new Error('Route not found');
        customError.statusCode = 404;
        throw customError;
      }
      throw error;
    }
  }
}