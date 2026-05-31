// src/app/shared/components/confirmation-model/confirmation-model.ts

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="open" class="fixed inset-0 z-modal grid place-items-center bg-slate-950/40 p-4">
      <section class="w-full max-w-sm rounded-lg bg-white p-5 shadow-xl">
        <h2 class="text-lg font-bold text-slate-950">{{ title }}</h2>
        <p class="mt-2 text-sm text-slate-600">{{ message }}</p>
        <div class="mt-5 flex justify-end gap-2">
          <button class="rounded-md border border-slate-200 px-3 py-2 font-semibold" (click)="cancel.emit()">Cancel</button>
          <button class="rounded-md bg-red-600 px-3 py-2 font-semibold text-white" (click)="confirm.emit()">Confirm</button>
        </div>
      </section>
    </div>
  `,
  styleUrl: './confirmation-model.css',
})
export class ConfirmationModel {
  @Input() open = false;
  @Input() title = 'Confirm action';
  @Input() message = 'Are you sure?';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
