// src/app/core/services/ride.service.ts

import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BookRideDto, PagedResult, Ride, RideFilter, RideStatus, RideStatusLog } from '../../models/grabcat.models';
import { demoCats, demoClinics, demoDrivers, demoLogs, demoRides } from '../../models/mock-data';

@Injectable({ providedIn: 'root' })
export class RideService {
  private readonly http = inject(HttpClient);
  private readonly rides = [...demoRides];

  book(dto: BookRideDto): Observable<Ride> {
    const cat = demoCats.find((item) => item.id === dto.catId) ?? demoCats[0];
    const clinic = demoClinics.find((item) => item.id === dto.clinicId) ?? demoClinics[0];
    const ride: Ride = {
      ...dto,
      id: crypto.randomUUID(),
      cat,
      clinic,
      ownerId: cat.ownerId,
      driver: demoDrivers[0],
      driverId: demoDrivers[0].id,
      status: RideStatus.DRIVER_ASSIGNED,
      fareAmount: 350 + Math.round(Math.random() * 120),
    };
    this.rides.unshift(ride);
    return this.http.post<Ride>(`${environment.apiUrl}/rides`, dto).pipe(catchError(() => of(ride)));
  }

  getAll(filter: RideFilter = {}): Observable<PagedResult<Ride>> {
    let params = new HttpParams();
    Object.entries(filter).forEach(([key, value]) => {
      if (value !== undefined) params = params.set(key, String(value));
    });
    const items = filter.status ? this.rides.filter((ride) => ride.status === filter.status) : this.rides;
    return this.http.get<PagedResult<Ride>>(`${environment.apiUrl}/rides`, { params }).pipe(
      catchError(() => of({ items, page: filter.page ?? 1, pageSize: filter.pageSize ?? 20, total: items.length })),
    );
  }

  getById(id: string): Observable<Ride> {
    const fallback = this.rides.find((ride) => ride.id === id) ?? this.rides[0];
    return this.http.get<Ride>(`${environment.apiUrl}/rides/${id}`).pipe(catchError(() => of(fallback)));
  }

  getLogs(id: string): Observable<RideStatusLog[]> {
    return this.http.get<RideStatusLog[]>(`${environment.apiUrl}/rides/${id}/logs`).pipe(
      catchError(() => of(demoLogs.filter((log) => log.rideId === id))),
    );
  }

  cancelRide(id: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/rides/${id}/cancel`, {}).pipe(catchError(() => of(undefined)));
  }

  bookReturn(id: string): Observable<Ride> {
    const source = this.rides.find((ride) => ride.id === id) ?? this.rides[0];
    return this.http.post<Ride>(`${environment.apiUrl}/rides/${id}/return`, {}).pipe(catchError(() => of({ ...source, id: crypto.randomUUID() })));
  }
}
