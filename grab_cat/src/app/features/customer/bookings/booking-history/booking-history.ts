// src/app/features/customer/bookings/booking-history/booking-history.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit, computed, inject, signal } from '@angular/core';
import { RideService } from '../../../../core/services/ride.service';
import { Ride, RideStatus } from '../../../../models/grabcat.models';
import { BookingCard } from '../../../../shared/components/booking-card/booking-card';

@Component({
  selector: 'app-booking-history',
  imports: [CommonModule, BookingCard],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-8">
      <h1 class="text-3xl font-black text-slate-950">Ride history</h1>
      <div class="mt-5 flex flex-wrap gap-2">
        <button *ngFor="let tab of tabs" class="rounded-md px-4 py-2 font-bold" [class.bg-slate-950]="activeTab() === tab" [class.text-white]="activeTab() === tab" (click)="activeTab.set(tab)">{{ tab }}</button>
      </div>
      <div class="mt-6 grid gap-4">
        <app-ride-card *ngFor="let ride of filtered()" [ride]="ride" />
      </div>
    </section>
  `,
  styleUrl: './booking-history.css',
})
export class BookingHistory implements OnInit {
  private readonly rideApi = inject(RideService);
  protected readonly rides = signal<Ride[]>([]);
  protected readonly activeTab = signal<'Active' | 'Upcoming' | 'Past'>('Active');
  protected readonly tabs: ('Active' | 'Upcoming' | 'Past')[] = ['Active', 'Upcoming', 'Past'];
  protected readonly filtered = computed(() => {
    if (this.activeTab() === 'Past') return this.rides().filter((ride) => [RideStatus.COMPLETED, RideStatus.CANCELLED].includes(ride.status));
    if (this.activeTab() === 'Upcoming') return this.rides().filter((ride) => [RideStatus.PENDING, RideStatus.DRIVER_ASSIGNED].includes(ride.status));
    return this.rides().filter((ride) => ![RideStatus.COMPLETED, RideStatus.CANCELLED].includes(ride.status));
  });

  ngOnInit(): void {
    this.rideApi.getAll().subscribe((result) => this.rides.set(result.items));
  }
}
