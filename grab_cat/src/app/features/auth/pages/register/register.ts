// src/app/features/auth/pages/register/register.ts

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  template: `
    <section class="mx-auto max-w-xl px-4 py-12">
      <form class="rounded-lg border border-slate-200 bg-white p-6 shadow-card" (ngSubmit)="submit()">
        <h1 class="text-3xl font-black text-slate-950">Create your GrabCat account</h1>
        <p class="mt-2 text-slate-600">For cat owners booking calm, trackable vet transport.</p>
        <div class="mt-6 grid gap-3">
          <input class="rounded-md border p-3" name="name" [(ngModel)]="name" placeholder="Name" />
          <input class="rounded-md border p-3" type="email" name="email" [(ngModel)]="email" placeholder="Email" />
          <input class="rounded-md border p-3" name="phone" [(ngModel)]="phone" placeholder="Phone" />
          <input class="rounded-md border p-3" type="password" name="password" [(ngModel)]="password" placeholder="Password" />
        </div>
        <button class="mt-5 w-full rounded-md bg-green-600 p-3 font-bold text-white">Register</button>
        <p class="mt-4 text-sm text-slate-600">Already have an account? <a routerLink="/login" class="font-bold text-green-700">Log in</a></p>
      </form>
    </section>
  `,
  styleUrl: './register.css',
})
export class Register {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected name = '';
  protected email = '';
  protected phone = '';
  protected password = '';

  submit(): void {
    this.auth.register({ name: this.name, email: this.email, phone: this.phone, password: this.password }).subscribe(() => void this.router.navigateByUrl('/'));
  }
}
