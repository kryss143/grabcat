// src/app/features/customer/bookings/booking-details/booking-details.ts

import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ReviewService } from '../../../../core/services/review.service';
import { RideService } from '../../../../core/services/ride.service';
import { TrackingService } from '../../../../core/services/tracking.service';
import { Ride, RideStatus, RideStatusLog } from '../../../../models/grabcat.models';
import { LiveMap } from '../../../../shared/components/live-map/live-map';
import { RideTimeline } from '../../../../shared/components/ride-timeline/ride-timeline';
import { StarRating } from '../../../../shared/components/star-rating/star-rating';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';

@Component({
  selector: 'app-booking-details',
  imports: [CommonModule, CurrencyPipe, DatePipe, FormsModule, LiveMap, RideTimeline, StarRating, StatusBadge],
  template: `
    <section class="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[1fr_380px]" *ngIf="ride() as selectedRide">
      <div class="space-y-6">
        <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-card">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 class="text-3xl font-black text-slate-950">{{ selectedRide.cat.name }} ride</h1>
              <p class="text-slate-600">{{ selectedRide.clinic.name }} • {{ selectedRide.scheduledAt | date:'medium' }}</p>
            </div>
            <app-status-badge [status]="tracking.rideStatus() ?? selectedRide.status" />
          </div>
        </div>
        <app-live-map [pickup]="selectedRide.pickupAddress" [dropoff]="selectedRide.dropoffAddress" [driverLocation]="tracking.driverLocation()" />
        <section class="rounded-lg border border-slate-200 bg-white p-5">
          <h2 class="mb-4 text-xl font-black">Status timeline</h2>
          <app-ride-timeline [logs]="logs()" />
        </section>
      </div>
      <aside class="space-y-4">
        <section class="rounded-lg border border-slate-200 bg-white p-5">
          <h2 class="font-black">Ride details</h2>
          <p class="mt-3 text-sm text-slate-600">{{ selectedRide.cat.name }} • {{ selectedRide.cat.breed }}</p>
          <p class="text-sm text-slate-600">{{ selectedRide.clinic.name }}</p>
          <p class="mt-4 text-3xl font-black text-slate-950">{{ selectedRide.fareAmount | currency:'PHP':'symbol-narrow' }}</p>
          <button class="mt-4 rounded-md border border-slate-200 px-4 py-2 font-bold" (click)="bookReturn(selectedRide)">Book return ride</button>
        </section>
        <section class="rounded-lg border border-slate-200 bg-white p-5" *ngIf="selectedRide.status === status.COMPLETED">
          <h2 class="font-black">Review driver</h2>
          <app-star-rating [(value)]="rating" />
          <textarea class="mt-3 w-full rounded-md border p-3" rows="3" [(ngModel)]="comment" placeholder="How did the ride go?"></textarea>
          <button class="mt-3 rounded-md bg-green-600 px-4 py-2 font-bold text-white" (click)="submitReview(selectedRide)">Submit review</button>
        </section>
      </aside>
    </section>
  `,
  styleUrl: './booking-details.css',
})
export class BookingDetails implements OnInit, OnDestroy {
  private readonly rideApi = inject(RideService);
  private readonly reviewApi = inject(ReviewService);
  private readonly route = inject(ActivatedRoute);
  protected readonly tracking = inject(TrackingService);
  protected readonly ride = signal<Ride | null>(null);
  protected readonly logs = signal<RideStatusLog[]>([]);
  protected readonly status = RideStatus;
  protected rating = 5;
  protected comment = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.rideApi.getById(id).subscribe((ride) => this.ride.set(ride));
    this.rideApi.getLogs(id).subscribe((logs) => this.logs.set(logs));
    this.tracking.connect(id);
  }

  ngOnDestroy(): void {
    this.tracking.disconnect();
  }

  bookReturn(ride: Ride): void {
    this.rideApi.bookReturn(ride.id).subscribe((returnRide) => this.ride.set(returnRide));
  }

  submitReview(ride: Ride): void {
    if (!ride.driverId) return;
    this.reviewApi.submit({ rideId: ride.id, driverId: ride.driverId, rating: this.rating, comment: this.comment }).subscribe();
  }
}
