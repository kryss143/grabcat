// src/app/shared/components/navbar/navbar.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { inject, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Role } from '../../../models/grabcat.models';
import { ThemeService } from '../../../theme/controller';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly themeService = inject(ThemeService);
  protected readonly mobileMenuOpen = signal(false);
  protected readonly userMenuOpen = signal(false);

  protected get links(): { path: string; label: string }[] {
    const role = this.auth.role();
    return [
      { path: '/book', label: 'Book' },
      { path: '/cats', label: 'Cats' },
      { path: '/rides', label: 'Rides' },
      { path: '/profile', label: 'Profile' },
      ...(role === Role.DRIVER ? [{ path: '/driver', label: 'Driver' }] : []),
      ...(role === Role.VET_STAFF ? [{ path: '/vet', label: 'Vet' }] : []),
      ...(role === Role.ADMIN ? [{ path: '/admin', label: 'Admin' }] : []),
    ];
  }

  logout(): void {
    this.closeMenus();
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }

  navigate(path: string): void {
    this.closeMenus();
    void this.router.navigateByUrl(path);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
    this.userMenuOpen.set(false);
  }

  toggleUserMenu(): void {
    this.userMenuOpen.update((open) => !open);
    this.mobileMenuOpen.set(false);
  }

  closeMenus(): void {
    this.mobileMenuOpen.set(false);
    this.userMenuOpen.set(false);
  }

  toggleTheme(event?: Event): void {
    if (!event) {
      this.themeService.toggleTheme();
      return;
    }

    const target = event.target as HTMLInputElement | null;
    if (!target) {
      this.themeService.toggleTheme();
      return;
    }

    const themeValue = target.value || null;
    const enabled = target.checked;
    if (themeValue) {
      this.themeService.toggleTheme(themeValue, enabled);
    } else {
      this.themeService.toggleTheme();
    }
  }
}
