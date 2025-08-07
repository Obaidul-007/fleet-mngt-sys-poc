Fleet Management System built with modern web technologies, offering dual backend implementations in both Node.js (TypeScript) and Python .

## Overview
This Fleet Management System provides a complete solution for managing vehicles, drivers, routes, assignments, and maintenance records. The system features a robust backend API with interactive documentation, comprehensive validation. 

### Key Features

- **Vehicle Management**: Complete CRUD operations for fleet vehicles
- **Driver Management**: Manage driver profiles, licenses, and status
- **Route Management**: Define and manage delivery/transport routes  
- **Assignment Management**: Assign vehicles and drivers to specific routes
- **Maintenance Tracking**: Schedule and track vehicle maintenance
- **Real-time Status Updates**: Track vehicle and driver availability
- **Interactive API Documentation**: Swagger/OpenAPI documentation
- **Dual Backend Options**: Choose between Node.js or Python implementation

## Tech Stack

### Backend 
**Node.js (TypeScript)**
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **ORM**: Prisma
- **Validation**: Express-validator
- **Documentation**: Swagger UI
- **Testing**: Jest + Supertest

### Database
- **Database**: PostgreSQL 14+
- **Migration**: Prisma Migrate (Node.js)

# Clone and setup
git clone repository-url
cd fleet-mngt-sys-poc
cd nodejs-backend

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your database credentials

# Setup database
npx prisma generate
npx prisma migrate dev --name init

# Seed sample data
npm run seed

# Start development server
npm run dev

# Server runs on http://localhost:5010

# API Documentation
Once the server is running, access the interactive API documentation:

Swagger UI: http://localhost:5010/api-docs
Health Check: http://localhost:5010/health


# Testing
cd nodejs-backend

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch

# Troubleshooting
Common Issues - Port 5010 already in use:
lsof -i :5010
kill -9 <PID>