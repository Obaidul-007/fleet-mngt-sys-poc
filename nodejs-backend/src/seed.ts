import prisma from './infrastructure/database/prisma-client';

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create sample vehicles
  const vehicles = await Promise.all([
    prisma.vehicle.create({
      data: {
        make: 'Toyota',
        model: 'Camry',
        year: 2022,
        licensePlate: 'ABC-123',
        vin: '1HGCM82633A123456',
        color: 'Silver',
        mileage: 15000,
        status: 'AVAILABLE',
      },
    }),
    prisma.vehicle.create({
      data: {
        make: 'Ford',
        model: 'Transit',
        year: 2021,
        licensePlate: 'XYZ-789',
        vin: '1FTBW2CM5MKA12345',
        color: 'White',
        mileage: 25000,
        status: 'AVAILABLE',
      },
    }),
    prisma.vehicle.create({
      data: {
        make: 'Honda',
        model: 'Civic',
        year: 2023,
        licensePlate: 'DEF-456',
        vin: '19XFC2F59NE123456',
        color: 'Blue',
        mileage: 8000,
        status: 'MAINTENANCE',
      },
    }),
  ]);

  console.log('✅ Created vehicles:', vehicles.length);

  // Create sample drivers
  const drivers = await Promise.all([
    prisma.driver.create({
      data: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1-555-0101',
        licenseNumber: 'DL123456789',
        licenseExpiry: new Date('2025-12-31'),
        status: 'AVAILABLE',
      },
    }),
    prisma.driver.create({
      data: {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        phone: '+1-555-0102',
        licenseNumber: 'DL987654321',
        licenseExpiry: new Date('2026-06-30'),
        status: 'AVAILABLE',
      },
    }),
    prisma.driver.create({
      data: {
        firstName: 'Mike',
        lastName: 'Johnson',
        email: 'mike.johnson@example.com',
        phone: '+1-555-0103',
        licenseNumber: 'DL456789123',
        licenseExpiry: new Date('2025-03-15'),
        status: 'ON_DUTY',
      },
    }),
  ]);

  console.log('✅ Created drivers:', drivers.length);

  // Create sample routes
  const routes = await Promise.all([
    prisma.route.create({
      data: {
        name: 'Downtown Circuit',
        startLocation: 'Main Office - 123 Business St',
        endLocation: 'Downtown Hub - 456 Commerce Ave',
        distance: 15.5,
        estimatedTime: 45,
        status: 'ACTIVE',
      },
    }),
    prisma.route.create({
      data: {
        name: 'Airport Shuttle',
        startLocation: 'City Center - 789 Central Plaza',
        endLocation: 'International Airport - Terminal 1',
        distance: 32.0,
        estimatedTime: 60,
        status: 'ACTIVE',
      },
    }),
    prisma.route.create({
      data: {
        name: 'Warehouse Delivery',
        startLocation: 'Distribution Center - 321 Industrial Blvd',
        endLocation: 'Client Warehouse - 654 Storage Way',
        distance: 8.2,
        estimatedTime: 25,
        status: 'ACTIVE',
      },
    }),
  ]);

  console.log('✅ Created routes:', routes.length);

  // Create sample assignments
  const assignments = await Promise.all([
    prisma.assignment.create({
      data: {
        vehicleId: vehicles[0].id,
        driverId: drivers[0].id,
        routeId: routes[0].id,
        startDate: new Date(),
        status: 'ACTIVE',
      },
    }),
    prisma.assignment.create({
      data: {
        vehicleId: vehicles[1].id,
        driverId: drivers[2].id,
        routeId: routes[1].id,
        startDate: new Date(),
        status: 'ACTIVE',
      },
    }),
  ]);

  console.log('✅ Created assignments:', assignments.length);

  // Create sample maintenance records
  const maintenanceRecords = await Promise.all([
    prisma.maintenanceRecord.create({
      data: {
        vehicleId: vehicles[2].id,
        type: 'ROUTINE',
        description: 'Regular maintenance check - oil change, filter replacement',
        cost: 150.00,
        scheduledDate: new Date(),
        status: 'IN_PROGRESS',
      },
    }),
    prisma.maintenanceRecord.create({
      data: {
        vehicleId: vehicles[0].id,
        type: 'INSPECTION',
        description: 'Annual safety inspection',
        cost: 75.00,
        scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        status: 'SCHEDULED',
      },
    }),
    prisma.maintenanceRecord.create({
      data: {
        vehicleId: vehicles[1].id,
        type: 'REPAIR',
        description: 'Brake pad replacement',
        cost: 320.00,
        scheduledDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        completedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        status: 'COMPLETED',
      },
    }),
  ]);

  console.log('✅ Created maintenance records:', maintenanceRecords.length);

  console.log('🎉 Database seeding completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`- Vehicles: ${vehicles.length}`);
  console.log(`- Drivers: ${drivers.length}`);
  console.log(`- Routes: ${routes.length}`);
  console.log(`- Assignments: ${assignments.length}`);
  console.log(`- Maintenance Records: ${maintenanceRecords.length}`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
