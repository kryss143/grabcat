// src/app/features/clinic/dashboard/dashboard.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit, inject, signal } from '@angular/core';
import { RideService } from '../../../core/services/ride.service';
import { Ride } from '../../../models/grabcat.models';
import { BookingCard } from '../../../shared/components/booking-card/booking-card';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, BookingCard],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-8">
      <h1 class="text-3xl font-black text-slate-950">Vet staff dashboard</h1>
      <p class="mt-1 text-slate-600">Today's expected arrivals and clinic handoff confirmations.</p>
      <div class="mt-6 grid gap-4">
        <article *ngFor="let ride of rides()" class="rounded-lg border border-slate-200 bg-white p-4 shadow-card">
          <app-ride-card [ride]="ride" />
          <button class="mt-3 rounded-md bg-teal-600 px-4 py-2 font-bold text-white">Confirm arrival</button>
        </article>
      </div>
    </section>
  `,
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly rideApi = inject(RideService);
  protected readonly rides = signal<Ride[]>([]);

  ngOnInit(): void {
    this.rideApi.getAll().subscribe((result) => this.rides.set(result.items));
  }
}
