// src/app/core/services/auth.service.ts

import { HttpClient } from '@angular/common/http';
import { Injectable, Signal, computed, inject, signal } from '@angular/core';
import { Observable, catchError, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, RegisterDto, Role, User } from '../../models/grabcat.models';
import { demoUser } from '../../models/mock-data';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly userSignal = signal<User | null>(this.loadUser());
  private readonly accessTokenSignal = signal<string | null>(localStorage.getItem('grabcat_access_token'));

  readonly currentUser: Signal<User | null> = this.userSignal.asReadonly();
  readonly isLoggedIn: Signal<boolean> = computed(() => this.currentUser() !== null);
  readonly role: Signal<Role | null> = computed(() => this.currentUser()?.role ?? null);

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, { email, password }).pipe(
      catchError(() => of(this.mockAuth(email))),
      tap((response) => this.persist(response)),
    );
  }

  register(dto: RegisterDto): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, dto).pipe(
      catchError(() => of(this.mockAuth(dto.email, dto.name))),
      tap((response) => this.persist(response)),
    );
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = localStorage.getItem('grabcat_refresh_token') ?? '';
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/refresh`, { refreshToken }).pipe(
      catchError(() => of(this.mockAuth(this.currentUser()?.email ?? demoUser.email, this.currentUser()?.name))),
      tap((response) => this.persist(response)),
    );
  }

  logout(): void {
    localStorage.removeItem('grabcat_access_token');
    localStorage.removeItem('grabcat_refresh_token');
    localStorage.removeItem('grabcat_user');
    this.userSignal.set(null);
    this.accessTokenSignal.set(null);
  }

  accessToken(): string | null {
    return this.accessTokenSignal();
  }

  private persist(response: AuthResponse): void {
    localStorage.setItem('grabcat_access_token', response.accessToken);
    localStorage.setItem('grabcat_refresh_token', response.refreshToken);
    localStorage.setItem('grabcat_user', JSON.stringify(response.user));
    this.accessTokenSignal.set(response.accessToken);
    this.userSignal.set(response.user);
  }

  private loadUser(): User | null {
    const stored = localStorage.getItem('grabcat_user');
    return stored ? (JSON.parse(stored) as User) : demoUser;
  }

  private mockAuth(email: string, name = 'Mina Santos'): AuthResponse {
    return {
      accessToken: 'demo-access-token',
      refreshToken: 'demo-refresh-token',
      user: { ...demoUser, email, name },
    };
  }
}
