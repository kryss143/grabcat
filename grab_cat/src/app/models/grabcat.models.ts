// src/app/models/grabcat.models.ts

export enum Role {
  CAT_OWNER = 'CAT_OWNER',
  DRIVER = 'DRIVER',
  VET_STAFF = 'VET_STAFF',
  ADMIN = 'ADMIN',
}

export enum RideStatus {
  PENDING = 'PENDING',
  DRIVER_ASSIGNED = 'DRIVER_ASSIGNED',
  DRIVER_EN_ROUTE = 'DRIVER_EN_ROUTE',
  CAT_PICKED_UP = 'CAT_PICKED_UP',
  IN_TRANSIT = 'IN_TRANSIT',
  ARRIVED_AT_CLINIC = 'ARRIVED_AT_CLINIC',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum VehicleType {
  SEDAN = 'SEDAN',
  VAN = 'VAN',
  PET_CARRIER_VAN = 'PET_CARRIER_VAN',
}

export enum VaccinationStatus {
  CURRENT = 'CURRENT',
  OVERDUE = 'OVERDUE',
  UNKNOWN = 'UNKNOWN',
}

export enum RideDirection {
  TO_VET = 'TO_VET',
  FROM_VET = 'FROM_VET',
}

export interface Address {
  label: string;
  street: string;
  city: string;
  postalCode: string;
  lat: number;
  lng: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  profileImageUrl?: string;
}

export interface Cat {
  id: string;
  ownerId: string;
  name: string;
  breed: string;
  age: number;
  weightKg: number;
  specialNotes?: string;
  vaccinationStatus: VaccinationStatus;
  imageUrl?: string;
  isActive: boolean;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
  email: string;
  lat: number;
  lng: number;
  operatingHours: { day: string; openTime: string; closeTime: string }[];
}

export interface Driver {
  id: string;
  userId: string;
  name: string;
  vehicleType: VehicleType;
  vehiclePlate: string;
  vehicleModel: string;
  currentLat?: number;
  currentLng?: number;
  isAvailable: boolean;
  rating: number;
  totalRides: number;
}

export interface Ride {
  id: string;
  catId: string;
  cat: Cat;
  ownerId: string;
  driverId?: string;
  driver?: Driver;
  clinicId: string;
  clinic: Clinic;
  direction: RideDirection;
  status: RideStatus;
  pickupAddress: Address;
  dropoffAddress: Address;
  scheduledAt: string;
  estimatedArrival?: string;
  actualPickupAt?: string;
  actualDropoffAt?: string;
  fareAmount: number;
  notes?: string;
}

export interface RideStatusLog {
  id: string;
  rideId: string;
  status: RideStatus;
  recordedAt: string;
  lat?: number;
  lng?: number;
  note?: string;
}

export interface Review {
  id: string;
  rideId: string;
  reviewerId: string;
  driverId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export type CreateCatDto = Omit<Cat, 'id' | 'ownerId' | 'isActive'>;
export type UpdateCatDto = Partial<CreateCatDto>;

export interface BookRideDto {
  catId: string;
  clinicId: string;
  direction: RideDirection;
  scheduledAt: string;
  pickupAddress: Address;
  dropoffAddress: Address;
  notes?: string;
}

export interface CreateReviewDto {
  rideId: string;
  driverId: string;
  rating: number;
  comment?: string;
}

export interface RideFilter {
  status?: RideStatus;
  from?: string;
  to?: string;
  catId?: string;
  page?: number;
  pageSize?: number;
}

export interface PagedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}
