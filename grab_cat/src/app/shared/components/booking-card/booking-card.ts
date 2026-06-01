// src/app/shared/components/booking-card/booking-card.ts

import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { Ride, RideDirection } from '../../../models/grabcat.models';
import { StatusBadge } from '../status-badge/status-badge';

@Component({
  selector: 'app-ride-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, StatusBadge],
  template: `
    <button
      type="button"
      (click)="openRide()"
      class="block w-full rounded-lg border border-slate-200 bg-white p-4 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <div class="grid gap-3 sm:grid-cols-[1fr_auto]">
        <div class="min-w-0">
          <p class="text-xs font-bold uppercase text-green-700">
            {{ ride.direction === direction.TO_VET ? 'TO VET' : 'HOME' }}
          </p>
          <h3 class="mt-1 text-lg font-bold leading-snug text-slate-950">
            {{ ride.cat.name }} to {{ ride.clinic.name }}
          </h3>
          <p class="text-sm text-slate-600">
            {{ ride.cat.breed }} - {{ ride.scheduledAt | date: 'medium' }}
          </p>
          <p class="text-sm text-slate-600" *ngIf="ride.driver">Driver: {{ ride.driver.name }}</p>
        </div>
        <div
          class="flex flex-row items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-start"
        >
          <app-status-badge [status]="ride.status"></app-status-badge>
          <span class="font-bold text-slate-950">{{
            ride.fareAmount | currency: 'PHP' : 'symbol-narrow'
          }}</span>
        </div>
      </div>
    </button>
  `,
  styleUrl: './booking-card.css',
})
export class BookingCard {
  private readonly router = inject(Router);
  @Input({ required: true }) ride!: Ride;
  protected readonly direction = RideDirection;

  openRide(): void {
    void this.router.navigate(['/rides', this.ride.id]);
  }
}
