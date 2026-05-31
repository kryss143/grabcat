// src/app/shared/components/status-badge/status-badge.ts

import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RideStatus, VaccinationStatus } from '../../../models/grabcat.models';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide" [ngClass]="classes">{{ label }}</span>`,
  styleUrl: './status-badge.css',
})
export class StatusBadge {
  @Input({ required: true }) status!: RideStatus | VaccinationStatus;

  get label(): string {
    return this.status.replaceAll('_', ' ');
  }

  get classes(): string {
    const map: Record<string, string> = {
      CURRENT: 'bg-green-100 text-green-800',
      OVERDUE: 'bg-amber-100 text-amber-800',
      UNKNOWN: 'bg-slate-100 text-slate-700',
      PENDING: 'bg-slate-100 text-slate-700',
      DRIVER_ASSIGNED: 'bg-blue-100 text-blue-800',
      DRIVER_EN_ROUTE: 'bg-amber-100 text-amber-800',
      CAT_PICKED_UP: 'bg-amber-100 text-amber-800',
      IN_TRANSIT: 'bg-blue-100 text-blue-800',
      ARRIVED_AT_CLINIC: 'bg-teal-100 text-teal-800',
      COMPLETED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800',
    };
    return map[this.status] ?? 'bg-slate-100 text-slate-700';
  }
}
