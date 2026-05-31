// src/app/models/mock-data.ts

import {
  Address,
  Cat,
  Clinic,
  Driver,
  Ride,
  RideDirection,
  RideStatus,
  RideStatusLog,
  Role,
  User,
  VaccinationStatus,
  VehicleType,
} from './grabcat.models';

export const demoUser: User = {
  id: 'user-owner-1',
  name: 'Mina Santos',
  email: 'mina@grabcat.test',
  phone: '+63 917 555 0142',
  role: Role.CAT_OWNER,
};

export const demoAddress: Address = {
  label: 'Home',
  street: '124 Narra Street',
  city: 'Quezon City',
  postalCode: '1100',
  lat: 14.6507,
  lng: 121.0494,
};

export const demoClinics: Clinic[] = [
  {
    id: 'clinic-1',
    name: 'Paws & Whiskers Veterinary Clinic',
    address: '88 Maginhawa Street',
    city: 'Quezon City',
    postalCode: '1101',
    phone: '+63 2 8888 1200',
    email: 'hello@pawswhiskers.test',
    lat: 14.6474,
    lng: 121.0622,
    operatingHours: [
      { day: 'Mon', openTime: '08:00', closeTime: '18:00' },
      { day: 'Tue', openTime: '08:00', closeTime: '18:00' },
      { day: 'Wed', openTime: '08:00', closeTime: '18:00' },
      { day: 'Thu', openTime: '08:00', closeTime: '18:00' },
      { day: 'Fri', openTime: '08:00', closeTime: '18:00' },
      { day: 'Sat', openTime: '09:00', closeTime: '15:00' },
    ],
  },
  {
    id: 'clinic-2',
    name: 'CatCare Animal Hospital',
    address: '45 Scout Rallos Avenue',
    city: 'Quezon City',
    postalCode: '1103',
    phone: '+63 2 8777 3400',
    email: 'frontdesk@catcare.test',
    lat: 14.6316,
    lng: 121.0342,
    operatingHours: [{ day: 'Mon-Sat', openTime: '07:30', closeTime: '19:00' }],
  },
];

export const demoCats: Cat[] = [
  {
    id: 'cat-1',
    ownerId: demoUser.id,
    name: 'Mochi',
    breed: 'Ragdoll',
    age: 3,
    weightKg: 4.8,
    specialNotes: 'Anxious around loud traffic',
    vaccinationStatus: VaccinationStatus.CURRENT,
    imageUrl: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80',
    isActive: true,
  },
  {
    id: 'cat-2',
    ownerId: demoUser.id,
    name: 'Taho',
    breed: 'Tabby',
    age: 5,
    weightKg: 5.4,
    vaccinationStatus: VaccinationStatus.OVERDUE,
    imageUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80',
    isActive: true,
  },
];

export const demoDrivers: Driver[] = [
  {
    id: 'driver-1',
    userId: 'user-driver-1',
    name: 'Leo Cruz',
    vehicleType: VehicleType.PET_CARRIER_VAN,
    vehiclePlate: 'GRC 1420',
    vehicleModel: 'Nissan NV200 Pet Carrier',
    currentLat: 14.641,
    currentLng: 121.052,
    isAvailable: true,
    rating: 4.9,
    totalRides: 212,
  },
];

export const demoRides: Ride[] = [
  {
    id: 'ride-1',
    catId: demoCats[0].id,
    cat: demoCats[0],
    ownerId: demoUser.id,
    driverId: demoDrivers[0].id,
    driver: demoDrivers[0],
    clinicId: demoClinics[0].id,
    clinic: demoClinics[0],
    direction: RideDirection.TO_VET,
    status: RideStatus.IN_TRANSIT,
    pickupAddress: demoAddress,
    dropoffAddress: {
      label: demoClinics[0].name,
      street: demoClinics[0].address,
      city: demoClinics[0].city,
      postalCode: demoClinics[0].postalCode,
      lat: demoClinics[0].lat,
      lng: demoClinics[0].lng,
    },
    scheduledAt: new Date(Date.now() + 45 * 60_000).toISOString(),
    estimatedArrival: new Date(Date.now() + 25 * 60_000).toISOString(),
    fareAmount: 385,
    notes: 'Please keep carrier covered with a light blanket.',
  },
  {
    id: 'ride-2',
    catId: demoCats[1].id,
    cat: demoCats[1],
    ownerId: demoUser.id,
    clinicId: demoClinics[1].id,
    clinic: demoClinics[1],
    direction: RideDirection.FROM_VET,
    status: RideStatus.COMPLETED,
    pickupAddress: {
      label: demoClinics[1].name,
      street: demoClinics[1].address,
      city: demoClinics[1].city,
      postalCode: demoClinics[1].postalCode,
      lat: demoClinics[1].lat,
      lng: demoClinics[1].lng,
    },
    dropoffAddress: demoAddress,
    scheduledAt: new Date(Date.now() - 4 * 86_400_000).toISOString(),
    actualDropoffAt: new Date(Date.now() - 4 * 86_400_000 + 52 * 60_000).toISOString(),
    fareAmount: 315,
  },
];

export const demoLogs: RideStatusLog[] = [
  { id: 'log-1', rideId: 'ride-1', status: RideStatus.DRIVER_ASSIGNED, recordedAt: new Date(Date.now() - 25 * 60_000).toISOString(), note: 'Leo accepted the ride.' },
  { id: 'log-2', rideId: 'ride-1', status: RideStatus.DRIVER_EN_ROUTE, recordedAt: new Date(Date.now() - 18 * 60_000).toISOString(), note: 'Driver is heading to pickup.' },
  { id: 'log-3', rideId: 'ride-1', status: RideStatus.CAT_PICKED_UP, recordedAt: new Date(Date.now() - 8 * 60_000).toISOString(), note: 'Mochi is secured in the carrier.' },
  { id: 'log-4', rideId: 'ride-1', status: RideStatus.IN_TRANSIT, recordedAt: new Date(Date.now() - 5 * 60_000).toISOString(), lat: 14.641, lng: 121.052 },
];
