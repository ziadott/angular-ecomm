import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PrimaryButton } from '../primary-button/primary-button';
import { Cart } from '../../services/cart';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [PrimaryButton, RouterLink],
  template: `
    <header class="bg-slate-100 px-4 py-3 shadow-md flex items-center gap-3">
      <a routerLink="/" class="text-xl font-semibold text-slate-800 hover:text-indigo-600 transition">
        My Store
      </a>

      <nav class="ml-auto flex items-center gap-3">
        <!-- Login / Logout (new control flow) -->
        @if (auth.loggedIn) {
          <button
            type="button"
            (click)="auth.logout()"
            class="rounded-lg bg-slate-800 px-3 py-1.5 text-white hover:bg-slate-900 transition"
          >
            Logout
          </button>
        } @else {
          <a
            routerLink="/login"
            class="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-50 transition"
          >
            Login
          </a>
        }

        <!-- Cart button (kept as your PrimaryButton) -->
        <app-primary-button
          [label]="'Cart (' + cartService.cart().length + ')'"
          routerLink="/cart"
        />
      </nav>
    </header>
  `,
})
export class Header {
  cartService = inject(Cart);
  auth = inject(AuthService);
}
