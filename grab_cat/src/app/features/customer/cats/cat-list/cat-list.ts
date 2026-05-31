// src/app/features/customer/cats/cat-list/cat-list.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OnInit, inject, signal } from '@angular/core';
import { CatService } from '../../../../core/services/cat.service';
import { Cat } from '../../../../models/grabcat.models';
import { CatCard } from '../../../../shared/components/cat-card/cat-card';

@Component({
  selector: 'app-cat-list',
  imports: [CommonModule, RouterLink, CatCard],
  template: `
    <section class="mx-auto max-w-7xl px-4 py-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-3xl font-black text-slate-950">My cats</h1>
          <p class="mt-1 text-slate-600">Profiles, vaccination status, and handling notes for booking.</p>
        </div>
        <a routerLink="/cats/new" class="rounded-md bg-green-600 px-4 py-2 font-bold text-white">Add cat</a>
      </div>
      <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <a *ngFor="let cat of cats()" [routerLink]="['/cats', cat.id, 'edit']" class="block">
          <app-cat-card [cat]="cat" />
        </a>
      </div>
    </section>
  `,
  styleUrl: './cat-list.css',
})
export class CatList implements OnInit {
  private readonly catApi = inject(CatService);
  protected readonly cats = signal<Cat[]>([]);

  ngOnInit(): void {
    this.catApi.getAll().subscribe((cats) => this.cats.set(cats));
  }
}
