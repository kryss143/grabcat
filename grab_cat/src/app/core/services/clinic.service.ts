// src/app/core/services/clinic.service.ts

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Clinic } from '../../models/grabcat.models';
import { demoClinics } from '../../models/mock-data';

@Injectable({ providedIn: 'root' })
export class ClinicService {
  private readonly http = inject(HttpClient);

  getAll(): Observable<Clinic[]> {
    return this.http.get<Clinic[]>(`${environment.apiUrl}/clinics`).pipe(catchError(() => of(demoClinics)));
  }

  getById(id: string): Observable<Clinic> {
    const fallback = demoClinics.find((clinic) => clinic.id === id) ?? demoClinics[0];
    return this.http.get<Clinic>(`${environment.apiUrl}/clinics/${id}`).pipe(catchError(() => of(fallback)));
  }
}
