// src/app/core/services/tracking.service.ts

import { Injectable, Signal, signal } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { environment } from '../../../environments/environment';
import { RideStatus } from '../../models/grabcat.models';

@Injectable({ providedIn: 'root' })
export class TrackingService {
  private readonly statusSignal = signal<RideStatus | null>(null);
  private readonly locationSignal = signal<{ lat: number; lng: number } | null>({ lat: 14.641, lng: 121.052 });
  private connection: HubConnection | null = null;

  readonly rideStatus: Signal<RideStatus | null> = this.statusSignal.asReadonly();
  readonly driverLocation: Signal<{ lat: number; lng: number } | null> = this.locationSignal.asReadonly();

  connect(rideId: string): void {
    this.disconnect();
    this.connection = new HubConnectionBuilder().withUrl(`${environment.signalRUrl}/ride?rideId=${rideId}`).withAutomaticReconnect().build();
    this.connection.on('RideStatusUpdated', (event: { status: RideStatus }) => this.statusSignal.set(event.status));
    this.connection.on('DriverLocationUpdated', (event: { lat: number; lng: number }) => this.locationSignal.set(event));
    void this.connection.start().catch(() => this.startDemoMotion());
  }

  disconnect(): void {
    if (this.connection) void this.connection.stop();
    this.connection = null;
  }

  private startDemoMotion(): void {
    const current = this.locationSignal() ?? { lat: 14.641, lng: 121.052 };
    this.locationSignal.set({ lat: current.lat + 0.001, lng: current.lng + 0.001 });
  }
}
