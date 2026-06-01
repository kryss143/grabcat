// src/app/shared/components/booking-wizard/booking-wizard.ts

import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Output, signal, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cat, Clinic, RideDirection } from '../../../models/grabcat.models';
import { CatCard } from '../cat-card/cat-card';

@Component({
  selector: 'app-booking-wizard',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, CatCard],
  template: `
    <section class="space-y-6">
      <div class="grid grid-cols-4 gap-2">
        <div
          *ngFor="let label of stepLabels; let i = index"
          class="h-2 rounded-full"
          [class.bg-green-600]="i <= step()"
          [class.bg-slate-200]="i > step()"
        ></div>
      </div>

      <section *ngIf="step() === 0" class="grid gap-4 md:grid-cols-2">
        <button
          *ngFor="let cat of cats()"
          class="text-left ring-green-600 focus:outline-none focus:ring-2"
          (click)="selectedCatId.set(cat.id)"
        >
          <app-cat-card [cat]="cat"></app-cat-card>
        </button>
      </section>

      <section *ngIf="step() === 1" class="space-y-4">
        <div class="flex gap-2">
          <button
            class="rounded-md px-4 py-2 font-bold"
            [class.bg-green-600]="direction() === rideDirection.TO_VET"
            [class.text-white]="direction() === rideDirection.TO_VET"
            (click)="direction.set(rideDirection.TO_VET)"
          >
            To vet
          </button>
          <button
            class="rounded-md px-4 py-2 font-bold"
            [class.bg-green-600]="direction() === rideDirection.FROM_VET"
            [class.text-white]="direction() === rideDirection.FROM_VET"
            (click)="direction.set(rideDirection.FROM_VET)"
          >
            Home
          </button>
        </div>
        <div class="grid gap-4 md:grid-cols-2">
          <button
            *ngFor="let clinic of clinics()"
            class="rounded-lg border p-4 text-left"
            [class.border-green-600]="clinic.id === selectedClinicId()"
            (click)="selectedClinicId.set(clinic.id)"
          >
            <h3 class="font-bold">{{ clinic.name }}</h3>
            <p class="text-sm text-slate-600">{{ clinic.address }}</p>
            <div class="mt-3 h-24 rounded bg-slate-100 p-3 text-xs text-slate-500">
              Map preview: {{ clinic.lat }}, {{ clinic.lng }}
            </div>
          </button>
        </div>
      </section>

      <section *ngIf="step() === 2" class="grid gap-4 md:grid-cols-2">
        <label class="space-y-2 text-sm font-semibold"
          >Date<input type="date" class="w-full rounded-md border p-3" [(ngModel)]="date"
        /></label>
        <label class="space-y-2 text-sm font-semibold"
          >Time slot<select class="w-full rounded-md border p-3" [(ngModel)]="time">
            <option *ngFor="let slot of timeSlots">{{ slot }}</option>
          </select></label
        >
      </section>

      <section *ngIf="step() === 3" class="rounded-lg border border-slate-200 bg-white p-5">
        <p class="text-sm text-slate-600">Estimated fare</p>
        <p class="text-3xl font-black text-slate-950">
          {{ fare | currency: 'PHP' : 'symbol-narrow' }}
        </p>
        <label class="mt-4 block text-sm font-semibold"
          >Notes<textarea
            class="mt-2 w-full rounded-md border p-3"
            rows="4"
            [(ngModel)]="notes"
          ></textarea>
        </label>
      </section>

      <div class="flex justify-between">
        <button
          class="rounded-md border border-slate-200 px-4 py-2 font-bold"
          [disabled]="step() === 0"
          (click)="back()"
        >
          Back
        </button>
        <button
          class="rounded-md bg-green-600 px-4 py-2 font-bold text-white"
          (click)="nextOrSubmit()"
        >
          {{ step() === 3 ? 'Confirm booking' : 'Next' }}
        </button>
      </div>
    </section>
  `,
  styleUrl: './booking-wizard.css',
})
export class BookingWizard {
  readonly cats = input.required<Cat[]>();
  readonly clinics = input.required<Clinic[]>();
  @Output() booked = new EventEmitter<{
    catId: string;
    clinicId: string;
    direction: RideDirection;
    scheduledAt: string;
    notes?: string;
  }>();

  protected readonly step = signal(0);
  protected readonly selectedCatId = signal<string>('');
  protected readonly selectedClinicId = signal<string>('');
  protected readonly direction = signal(RideDirection.TO_VET);
  protected readonly rideDirection = RideDirection;
  protected readonly stepLabels = ['Cat', 'Clinic', 'Time', 'Fare'];
  protected readonly timeSlots = ['08:00', '09:30', '11:00', '13:30', '15:00', '16:30'];
  protected date = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
  protected time = '09:30';
  protected notes = '';
  protected fare = 385;

  back(): void {
    this.step.update((value) => Math.max(0, value - 1));
  }

  nextOrSubmit(): void {
    if (this.step() < 3) {
      this.step.update((value) => value + 1);
      return;
    }
    const scheduledAt = new Date(`${this.date}T${this.time}:00`).toISOString();
    this.booked.emit({
      catId: this.selectedCatId() || this.cats()[0]?.id,
      clinicId: this.selectedClinicId() || this.clinics()[0]?.id,
      direction: this.direction(),
      scheduledAt,
      notes: this.notes,
    });
  }
}
