// src/app/features/auth/pages/login/login.ts

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  template: `
    <section class="mx-auto grid min-h-[78vh] max-w-5xl items-center gap-8 px-4 py-12 md:grid-cols-2">
      <div>
        <p class="text-sm font-bold uppercase text-green-700">Welcome back</p>
        <h1 class="mt-3 text-4xl font-black text-slate-950">Track every whisker-safe ride.</h1>
        <p class="mt-4 text-slate-600">Log in to book vet trips, manage cats, and follow live driver updates.</p>
      </div>
      <form class="rounded-lg border border-slate-200 bg-white p-6 shadow-card" (ngSubmit)="submit()">
        <h2 class="text-2xl font-black">Log in</h2>
        <input class="mt-5 w-full rounded-md border p-3" type="email" name="email" [(ngModel)]="email" placeholder="Email" />
        <input class="mt-3 w-full rounded-md border p-3" type="password" name="password" [(ngModel)]="password" placeholder="Password" />
        <button class="mt-5 w-full rounded-md bg-green-600 p-3 font-bold text-white">Log in</button>
        <p class="mt-4 text-sm text-slate-600">No account yet? <a routerLink="/register" class="font-bold text-green-700">Register</a></p>
      </form>
    </section>
  `,
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected email = 'mina@grabcat.test';
  protected password = 'Demo1234!';

  submit(): void {
    this.auth.login(this.email, this.password).subscribe(() => void this.router.navigateByUrl('/'));
  }
}
