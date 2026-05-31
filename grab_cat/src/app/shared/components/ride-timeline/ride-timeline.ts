// src/app/shared/components/ride-timeline/ride-timeline.ts

import { CommonModule, DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RideStatusLog } from '../../../models/grabcat.models';
import { StatusBadge } from '../status-badge/status-badge';

@Component({
  selector: 'app-ride-timeline',
  standalone: true,
  imports: [CommonModule, DatePipe, StatusBadge],
  template: `
    <ol class="space-y-4">
      <li *ngFor="let log of logs" class="flex gap-3">
        <span class="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-green-100 text-green-700">OK</span>
        <div>
          <app-status-badge [status]="log.status" />
          <p class="mt-1 text-sm text-slate-600">{{ log.recordedAt | date:'medium' }}</p>
          <p class="text-sm text-slate-700" *ngIf="log.note">{{ log.note }}</p>
        </div>
      </li>
    </ol>
  `,
  styleUrl: './ride-timeline.css',
})
export class RideTimeline {
  @Input({ required: true }) logs: RideStatusLog[] = [];
}
