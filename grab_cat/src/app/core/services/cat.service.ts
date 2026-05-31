// src/app/core/services/cat.service.ts

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cat, CreateCatDto, UpdateCatDto } from '../../models/grabcat.models';
import { demoCats, demoUser } from '../../models/mock-data';

@Injectable({ providedIn: 'root' })
export class CatService {
  private readonly http = inject(HttpClient);
  private readonly cats = [...demoCats];

  getAll(): Observable<Cat[]> {
    return this.http.get<Cat[]>(`${environment.apiUrl}/cats`).pipe(catchError(() => of(this.cats.filter((cat) => cat.isActive))));
  }

  getById(id: string): Observable<Cat> {
    const fallback = this.cats.find((cat) => cat.id === id) ?? this.cats[0];
    return this.http.get<Cat>(`${environment.apiUrl}/cats/${id}`).pipe(catchError(() => of(fallback)));
  }

  create(dto: CreateCatDto): Observable<Cat> {
    const cat: Cat = { ...dto, id: crypto.randomUUID(), ownerId: demoUser.id, isActive: true };
    this.cats.push(cat);
    return this.http.post<Cat>(`${environment.apiUrl}/cats`, dto).pipe(catchError(() => of(cat)));
  }

  update(id: string, dto: UpdateCatDto): Observable<Cat> {
    const existing = this.cats.find((cat) => cat.id === id) ?? this.cats[0];
    const updated = { ...existing, ...dto };
    return this.http.put<Cat>(`${environment.apiUrl}/cats/${id}`, dto).pipe(catchError(() => of(updated)));
  }

  softDelete(id: string): Observable<void> {
    const cat = this.cats.find((item) => item.id === id);
    if (cat) cat.isActive = false;
    return this.http.delete<void>(`${environment.apiUrl}/cats/${id}`).pipe(catchError(() => of(undefined)));
  }
}
