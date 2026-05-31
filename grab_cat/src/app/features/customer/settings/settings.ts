// src/app/features/customer/settings/settings.ts

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-settings',
  imports: [FormsModule],
  template: `
    <section class="mx-auto max-w-2xl px-4 py-8">
      <h1 class="text-3xl font-black text-slate-950">Profile</h1>
      <form class="mt-6 grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-card" (ngSubmit)="save()">
        <input class="rounded-md border p-3" name="name" [(ngModel)]="name" placeholder="Name" />
        <input class="rounded-md border p-3" name="phone" [(ngModel)]="phone" placeholder="Phone" />
        <input class="rounded-md border p-3" name="profileImageUrl" [(ngModel)]="profileImageUrl" placeholder="Profile image URL" />
        <input class="rounded-md border p-3" type="password" name="password" [(ngModel)]="password" placeholder="New password" />
        <button class="rounded-md bg-green-600 p-3 font-bold text-white">Save profile</button>
      </form>
    </section>
  `,
  styleUrl: './settings.css',
})
export class Settings {
  private readonly auth = inject(AuthService);
  protected name = this.auth.currentUser()?.name ?? '';
  protected phone = this.auth.currentUser()?.phone ?? '';
  protected profileImageUrl = this.auth.currentUser()?.profileImageUrl ?? '';
  protected password = '';

  save(): void {
    this.password = '';
  }
}
