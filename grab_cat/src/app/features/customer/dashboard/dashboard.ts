// src/app/features/customer/dashboard/dashboard.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OnInit, inject, signal } from '@angular/core';
import { RideService } from '../../../core/services/ride.service';
import { Ride } from '../../../models/grabcat.models';
import { BookingCard } from '../../../shared/components/booking-card/booking-card';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, BookingCard],
  template: `
    <section class="mx-auto max-w-7xl px-4 py-12 lg:py-16">
      <div class="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p class="text-sm font-bold uppercase text-green-700">Door to clinic, then safely home</p>
          <h1 class="mt-3 max-w-3xl text-4xl font-black leading-tight text-slate-950 md:text-5xl">Book a ride for your cat</h1>
          <p class="mt-5 max-w-2xl text-lg text-slate-600">GrabCat dispatches trained drivers with pet-safe carriers, clinic handoff notes, and live tracking for every vet visit.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a routerLink="/book" class="rounded-md bg-green-600 px-5 py-3 font-bold text-white">Book a ride</a>
            <a routerLink="/cats" class="rounded-md border border-slate-200 px-5 py-3 font-bold text-slate-800">Manage cats</a>
          </div>
        </div>
        <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-card">
          <h2 class="text-xl font-black text-slate-950">Recent rides</h2>
          <div class="mt-4 space-y-3">
            <app-ride-card *ngFor="let ride of rides()" [ride]="ride" />
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly rideApi = inject(RideService);
  protected readonly rides = signal<Ride[]>([]);

  ngOnInit(): void {
    this.rideApi.getAll().subscribe((result) => this.rides.set(result.items.slice(0, 3)));
  }
}
