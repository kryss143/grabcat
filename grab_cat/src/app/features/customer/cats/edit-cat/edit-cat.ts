// src/app/features/customer/cats/edit-cat/edit-cat.ts

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { OnInit, inject } from '@angular/core';
import { CatService } from '../../../../core/services/cat.service';
import { VaccinationStatus } from '../../../../models/grabcat.models';

@Component({
  selector: 'app-edit-cat',
  imports: [FormsModule],
  template: `
    <section class="mx-auto max-w-2xl px-4 py-8">
      <h1 class="text-3xl font-black text-slate-950">Edit cat profile</h1>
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
        <div class="flex justify-between gap-3">
          <button type="button" class="rounded-md border border-red-200 px-4 py-2 font-bold text-red-700" (click)="remove()">Delete</button>
          <button class="rounded-md bg-green-600 px-4 py-2 font-bold text-white">Save changes</button>
        </div>
      </form>
    </section>
  `,
  styleUrl: './edit-cat.css',
})
export class EditCat implements OnInit {
  private readonly catApi = inject(CatService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly statuses = Object.values(VaccinationStatus);
  protected id = '';
  protected name = '';
  protected breed = '';
  protected age = 1;
  protected weightKg = 4;
  protected vaccinationStatus = VaccinationStatus.UNKNOWN;
  protected imageUrl = '';
  protected specialNotes = '';

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';
    this.catApi.getById(this.id).subscribe((cat) => {
      this.name = cat.name;
      this.breed = cat.breed;
      this.age = cat.age;
      this.weightKg = cat.weightKg;
      this.vaccinationStatus = cat.vaccinationStatus;
      this.imageUrl = cat.imageUrl ?? '';
      this.specialNotes = cat.specialNotes ?? '';
    });
  }

  submit(): void {
    this.catApi.update(this.id, {
      name: this.name,
      breed: this.breed,
      age: this.age,
      weightKg: this.weightKg,
      vaccinationStatus: this.vaccinationStatus,
      imageUrl: this.imageUrl,
      specialNotes: this.specialNotes,
    }).subscribe(() => void this.router.navigateByUrl('/cats'));
  }

  remove(): void {
    this.catApi.softDelete(this.id).subscribe(() => void this.router.navigateByUrl('/cats'));
  }
}
