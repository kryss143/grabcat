// src/app/features/customer/bookings/create-booking/create-booking.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OnInit, inject, signal } from '@angular/core';
import { CatService } from '../../../../core/services/cat.service';
import { ClinicService } from '../../../../core/services/clinic.service';
import { RideService } from '../../../../core/services/ride.service';
import { BookRideDto, Cat, Clinic, RideDirection } from '../../../../models/grabcat.models';
import { demoAddress } from '../../../../models/mock-data';
import { BookingWizard } from '../../../../shared/components/booking-wizard/booking-wizard';

@Component({
  selector: 'app-create-booking',
  imports: [CommonModule, BookingWizard],
  template: `
    <section class="mx-auto max-w-5xl px-4 py-8">
      <h1 class="text-3xl font-black text-slate-950">Book a ride</h1>
      <p class="mt-2 text-slate-600">A four-step flow for cat, clinic, schedule, fare preview, and notes.</p>
      <div class="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-card">
        <app-booking-wizard [cats]="cats()" [clinics]="clinics()" (booked)="book($event)" />
      </div>
    </section>
  `,
  styleUrl: './create-booking.css',
})
export class CreateBooking implements OnInit {
  private readonly catApi = inject(CatService);
  private readonly clinicApi = inject(ClinicService);
  private readonly rideApi = inject(RideService);
  private readonly router = inject(Router);
  protected readonly cats = signal<Cat[]>([]);
  protected readonly clinics = signal<Clinic[]>([]);

  ngOnInit(): void {
    this.catApi.getAll().subscribe((cats) => this.cats.set(cats));
    this.clinicApi.getAll().subscribe((clinics) => this.clinics.set(clinics));
  }

  book(event: { catId: string; clinicId: string; direction: RideDirection; scheduledAt: string; notes?: string }): void {
    const clinic = this.clinics().find((item) => item.id === event.clinicId) ?? this.clinics()[0];
    const dto: BookRideDto = {
      ...event,
      pickupAddress: demoAddress,
      dropoffAddress: { label: clinic.name, street: clinic.address, city: clinic.city, postalCode: clinic.postalCode, lat: clinic.lat, lng: clinic.lng },
    };
    this.rideApi.book(dto).subscribe((ride) => void this.router.navigate(['/rides', ride.id]));
  }
}
