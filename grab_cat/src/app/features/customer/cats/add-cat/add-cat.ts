// src/app/features/customer/cats/add-cat/add-cat.ts

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { CatService } from '../../../../core/services/cat.service';
import { VaccinationStatus } from '../../../../models/grabcat.models';

@Component({
  selector: 'app-add-cat',
  imports: [FormsModule],
  template: `
    <section class="mx-auto max-w-2xl px-4 py-8">
      <h1 class="text-3xl font-black text-slate-950">Add cat</h1>
      <form class="mt-6 grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-card" (ngSubmit)="submit()">
        <input class="rounded-md border p-3" name="name" [(ngModel)]="name" placeholder="Cat name" />
        <input class="rounded-md border p-3" name="breed" [(ngModel)]="breed" placeholder="Breed" />
        <div class="grid gap-4 md:grid-cols-2">
          <input class="rounded-md border p-3" type="number" name="age" [(ngModel)]="age" placeholder="Age" />
          <input class="rounded-md border p-3" type="number" name="weightKg" [(ngModel)]="weightKg" placeholder="Weight kg" />
        </div>
        <select class="rounded-md border p-3" name="vaccinationStatus" [(ngModel)]="vaccinationStatus">
          <option *ngFor="let status of statuses" [ngValue]="status">{{ status }}</option>
        </select>
        <input class="rounded-md border p-3" name="imageUrl" [(ngModel)]="imageUrl" placeholder="Image URL" />
        <textarea class="rounded-md border p-3" rows="4" name="specialNotes" [(ngModel)]="specialNotes" placeholder="Special handling notes"></textarea>
        <button class="rounded-md bg-green-600 p-3 font-bold text-white">Save cat</button>
      </form>
    </section>
  `,
  styleUrl: './add-cat.css',
})
export class AddCat {
  private readonly catApi = inject(CatService);
  private readonly router = inject(Router);
  protected readonly statuses = Object.values(VaccinationStatus);
  protected name = '';
  protected breed = '';
  protected age = 1;
  protected weightKg = 4;
  protected vaccinationStatus = VaccinationStatus.UNKNOWN;
  protected imageUrl = '';
  protected specialNotes = '';

  submit(): void {
    this.catApi.create({
      name: this.name,
      breed: this.breed,
      age: this.age,
      weightKg: this.weightKg,
      vaccinationStatus: this.vaccinationStatus,
      imageUrl: this.imageUrl,
      specialNotes: this.specialNotes,
    }).subscribe(() => void this.router.navigateByUrl('/cats'));
  }
}
