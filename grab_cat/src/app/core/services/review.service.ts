// src/app/core/services/review.service.ts

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CreateReviewDto, Review } from '../../models/grabcat.models';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private readonly http = inject(HttpClient);

  submit(dto: CreateReviewDto): Observable<Review> {
    const fallback: Review = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), reviewerId: 'user-owner-1', ...dto };
    return this.http.post<Review>(`${environment.apiUrl}/reviews`, dto).pipe(catchError(() => of(fallback)));
  }
}
