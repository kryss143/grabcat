// src/app/shared/components/star-rating/star-rating.ts

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex gap-1" [attr.aria-label]="value + ' out of 5 stars'">
      <button
        *ngFor="let star of stars"
        type="button"
        class="text-2xl"
        [class.text-amber-400]="star <= value"
        [class.text-slate-300]="star > value"
        [disabled]="readonly"
        (click)="set(star)"
      >
        *
      </button>
    </div>
  `,
  styleUrl: './star-rating.css',
})
export class StarRating {
  @Input() value = 0;
  @Input() readonly = false;
  @Output() valueChange = new EventEmitter<number>();
  protected readonly stars = [1, 2, 3, 4, 5];

  set(value: number): void {
    if (!this.readonly) {
      this.value = value;
      this.valueChange.emit(value);
    }
  }
}
