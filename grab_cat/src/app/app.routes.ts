// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { Dashboard as AdminDashboard } from './features/admin/dashboard/dashboard';
import { Login } from './features/auth/pages/login/login';
import { Register } from './features/auth/pages/register/register';
import { Dashboard as VetDashboard } from './features/clinic/dashboard/dashboard';
import { BookingDetails } from './features/customer/bookings/booking-details/booking-details';
import { BookingHistory } from './features/customer/bookings/booking-history/booking-history';
import { CreateBooking } from './features/customer/bookings/create-booking/create-booking';
import { AddCat } from './features/customer/cats/add-cat/add-cat';
import { CatList } from './features/customer/cats/cat-list/cat-list';
import { EditCat } from './features/customer/cats/edit-cat/edit-cat';
import { Dashboard as CustomerDashboard } from './features/customer/dashboard/dashboard';
import { Settings } from './features/customer/settings/settings';
import { Dashboard as DriverDashboard } from './features/driver/dashboard/dashboard';
import { Role } from './models/grabcat.models';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '', component: CustomerDashboard, canActivate: [authGuard] },
  { path: 'cats', component: CatList, canActivate: [authGuard] },
  { path: 'cats/new', component: AddCat, canActivate: [authGuard] },
  { path: 'cats/:id/edit', component: EditCat, canActivate: [authGuard] },
  { path: 'book', component: CreateBooking, canActivate: [authGuard] },
  { path: 'rides', component: BookingHistory, canActivate: [authGuard] },
  { path: 'rides/:id', component: BookingDetails, canActivate: [authGuard] },
  { path: 'driver', component: DriverDashboard, canActivate: [authGuard, roleGuard], data: { roles: [Role.DRIVER] } },
  { path: 'vet', component: VetDashboard, canActivate: [authGuard, roleGuard], data: { roles: [Role.VET_STAFF] } },
  { path: 'admin', component: AdminDashboard, canActivate: [authGuard, roleGuard], data: { roles: [Role.ADMIN] } },
  { path: 'profile', component: Settings, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
