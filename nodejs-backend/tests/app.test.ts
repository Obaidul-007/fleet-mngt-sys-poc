import request from 'supertest';
import app from '../src/app';

describe('Fleet Management API', () => {
  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);
      
      expect(response.body.status).toBe('OK');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
    });
  });

  describe('GET /api/vehicles', () => {
    it('should return vehicles list', async () => {
      const response = await request(app)
        .get('/api/vehicles')
        .expect(200);
      
      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('count');
    });
  });

  describe('GET /api/drivers', () => {
    it('should return drivers list', async () => {
      const response = await request(app)
        .get('/api/drivers')
        .expect(200);
      
      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('count');
    });
  });

  describe('GET /api/routes', () => {
    it('should return routes list', async () => {
      const response = await request(app)
        .get('/api/routes')
        .expect(200);
      
      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('count');
    });
  });

  describe('GET /api/maintenance', () => {
    it('should return maintenance records list', async () => {
      const response = await request(app)
        .get('/api/maintenance')
        .expect(200);
      
      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('count');
    });
  });

  describe('POST /api/vehicles', () => {
    it('should create a new vehicle', async () => {
      const newVehicle = {
        make: 'Tesla',
        model: 'Model 3',
        year: 2023,
        licensePlate: 'TEST-123',
        vin: '5YJ3E1EA4NF123456',
        color: 'Red',
        mileage: 5000
      };

      const response = await request(app)
        .post('/api/vehicles')
        .send(newVehicle)
        .expect(201);
      
      expect(response.body.success).toBe(true);
      expect(response.body.data.make).toBe(newVehicle.make);
      expect(response.body.data.model).toBe(newVehicle.model);
    });

    it('should return validation error for invalid data', async () => {
      const invalidVehicle = {
        make: '', // Invalid: empty make
        model: 'Model 3',
        year: 1800 // Invalid: year too old
      };

      const response = await request(app)
        .post('/api/vehicles')
        .send(invalidVehicle)
        .expect(400);
      
      expect(response.body.success).toBe(false);
    });
  });

  describe('404 handler', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/api/non-existent-endpoint')
        .expect(404);
      
      expect(response.body.error).toBe('Not Found');
    });
  });
});
