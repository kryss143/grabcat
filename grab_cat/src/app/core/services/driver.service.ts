// src/app/core/services/driver.service.ts

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Review } from '../../models/grabcat.models';

@Injectable({ providedIn: 'root' })
export class DriverService {
  private readonly http = inject(HttpClient);

  updateAvailability(isAvailable: boolean): Observable<void> {
    return this.http.put<void>(`${environment.apiUrl}/drivers/me/availability`, { isAvailable }).pipe(catchError(() => of(undefined)));
  }

  updateLocation(lat: number, lng: number): Observable<void> {
    return this.http.patch<void>(`${environment.apiUrl}/drivers/me/location`, { lat, lng }).pipe(catchError(() => of(undefined)));
  }

  getReviews(driverId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${environment.apiUrl}/drivers/${driverId}/reviews`).pipe(catchError(() => of([])));
  }
}
