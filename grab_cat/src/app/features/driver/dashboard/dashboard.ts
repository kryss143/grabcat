// src/app/features/driver/dashboard/dashboard.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnDestroy, OnInit, inject, signal } from '@angular/core';
import { DriverService } from '../../../core/services/driver.service';
import { RideService } from '../../../core/services/ride.service';
import { Ride, RideStatus } from '../../../models/grabcat.models';
import { BookingCard } from '../../../shared/components/booking-card/booking-card';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, BookingCard],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-3xl font-black text-slate-950">Driver dashboard</h1>
          <p class="mt-1 text-slate-600">Availability, incoming requests, and active ride guidance.</p>
        </div>
        <button class="rounded-md px-4 py-2 font-bold" [class.bg-green-600]="available()" [class.text-white]="available()" [class.border]="!available()" (click)="toggle()">{{ available() ? 'Available' : 'Offline' }}</button>
      </div>
      <div class="mt-6 grid gap-4 lg:grid-cols-2">
        <section class="rounded-lg border border-slate-200 bg-white p-5 shadow-card">
          <h2 class="text-xl font-black">Incoming ride requests</h2>
          <div class="mt-4 space-y-3"><app-ride-card *ngFor="let ride of rides()" [ride]="ride" /></div>
        </section>
        <section class="rounded-lg border border-slate-200 bg-white p-5 shadow-card">
          <h2 class="text-xl font-black">Active ride</h2>
          <p class="mt-3 text-slate-600">When available, your current location is broadcast every 15 seconds.</p>
          <div class="mt-4 rounded-md bg-slate-100 p-4 text-sm text-slate-700">Navigation hint: keep acceleration gentle, avoid loud pickup areas, and confirm the carrier latch before departure.</div>
        </section>
      </div>
    </section>
  `,
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit, OnDestroy {
  private readonly driverApi = inject(DriverService);
  private readonly rideApi = inject(RideService);
  protected readonly available = signal(false);
  protected readonly rides = signal<Ride[]>([]);
  private timer: number | null = null;

  ngOnInit(): void {
    this.rideApi.getAll().subscribe((result) => this.rides.set(result.items.filter((ride) => ride.status !== RideStatus.COMPLETED)));
  }

  ngOnDestroy(): void {
    if (this.timer) window.clearInterval(this.timer);
  }

  toggle(): void {
    this.available.update((value) => !value);
    this.driverApi.updateAvailability(this.available()).subscribe();
    if (this.available() && !this.timer) {
      this.timer = window.setInterval(() => this.driverApi.updateLocation(14.64 + Math.random() / 100, 121.05 + Math.random() / 100).subscribe(), 15_000);
    }
  }
}
