// src/app/shared/components/cat-card/cat-card.ts

import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Cat } from '../../../models/grabcat.models';
import { StatusBadge } from '../status-badge/status-badge';

@Component({
  selector: 'app-cat-card',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, StatusBadge],
  template: `
    <article class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card">
      <img *ngIf="cat.imageUrl" [ngSrc]="cat.imageUrl" width="640" height="420" class="h-44 w-full object-cover" [alt]="cat.name" />
      <div class="space-y-3 p-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="text-lg font-bold text-slate-950">{{ cat.name }}</h3>
            <p class="text-sm text-slate-600">{{ cat.breed }} - {{ cat.age }} years - {{ cat.weightKg }} kg</p>
          </div>
          <app-status-badge [status]="cat.vaccinationStatus" />
        </div>
        <p class="min-h-10 text-sm text-slate-600">{{ cat.specialNotes || 'No special handling notes.' }}</p>
      </div>
    </article>
  `,
  styleUrl: './cat-card.css',
})
export class CatCard {
  @Input({ required: true }) cat!: Cat;
}
