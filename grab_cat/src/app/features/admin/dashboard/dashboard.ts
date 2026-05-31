// src/app/features/admin/dashboard/dashboard.ts

import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { OnInit, computed, inject, signal } from '@angular/core';
import { RideService } from '../../../core/services/ride.service';
import { Ride } from '../../../models/grabcat.models';
import { BookingCard } from '../../../shared/components/booking-card/booking-card';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, CurrencyPipe, BookingCard],
  template: `
    <section class="mx-auto max-w-7xl px-4 py-8">
      <h1 class="text-3xl font-black text-slate-950">Admin dashboard</h1>
      <div class="mt-5 flex flex-wrap gap-2">
        <button *ngFor="let tab of tabs" class="rounded-md px-4 py-2 font-bold" [class.bg-slate-950]="activeTab() === tab" [class.text-white]="activeTab() === tab" (click)="activeTab.set(tab)">{{ tab }}</button>
      </div>
      <section class="mt-6 grid gap-4 md:grid-cols-4" *ngIf="activeTab() === 'Analytics'">
        <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-card"><p class="text-sm text-slate-600">Total rides</p><strong class="text-3xl">{{ rides().length }}</strong></div>
        <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-card"><p class="text-sm text-slate-600">Total revenue</p><strong class="text-3xl">{{ totalRevenue() | currency:'PHP':'symbol-narrow' }}</strong></div>
        <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-card"><p class="text-sm text-slate-600">Avg fare</p><strong class="text-3xl">{{ averageFare() | currency:'PHP':'symbol-narrow' }}</strong></div>
        <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-card"><p class="text-sm text-slate-600">Active drivers</p><strong class="text-3xl">4</strong></div>
      </section>
      <section class="mt-6 grid gap-4" *ngIf="activeTab() === 'Rides'"><app-ride-card *ngFor="let ride of rides()" [ride]="ride" /></section>
      <section class="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-card" *ngIf="activeTab() !== 'Analytics' && activeTab() !== 'Rides'">
        <h2 class="text-xl font-black">{{ activeTab() }}</h2>
        <p class="mt-2 text-slate-600">CRUD table placeholder wired for API data and admin actions.</p>
      </section>
    </section>
  `,
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly rideApi = inject(RideService);
  protected readonly tabs = ['Analytics', 'Clinics', 'Drivers', 'Users', 'Rides'] as const;
  protected readonly activeTab = signal<(typeof this.tabs)[number]>('Analytics');
  protected readonly rides = signal<Ride[]>([]);
  protected readonly totalRevenue = computed(() => this.rides().reduce((sum, ride) => sum + ride.fareAmount, 0));
  protected readonly averageFare = computed(() => (this.rides().length ? this.totalRevenue() / this.rides().length : 0));

  ngOnInit(): void {
    this.rideApi.getAll().subscribe((result) => this.rides.set(result.items));
  }
}
