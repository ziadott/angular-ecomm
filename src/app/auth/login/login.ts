import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-[60vh] flex items-center justify-center p-6">
      <div class="w-full max-w-sm rounded-2xl border border-slate-200 bg-white/70 shadow-sm backdrop-blur p-6">
        <h2 class="text-xl font-semibold text-slate-800">Sign in</h2>
        <p class="mt-1 text-sm text-slate-500">Use the demo credentials below.</p>

        <form class="mt-5 grid gap-4" [formGroup]="form" (ngSubmit)="onSubmit()">
          <label class="grid gap-1">
            <span class="text-sm text-slate-700">Username</span>
            <input
              formControlName="username"
              class="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          <label class="grid gap-1">
            <span class="text-sm text-slate-700">Password</span>
            <input
              type="password"
              formControlName="password"
              class="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          <button
            type="submit"
            [disabled]="form.invalid"
            class="mt-1 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-white
                   disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-700 transition"
          >
            Sign in
          </button>

          @if (error) {
            <p class="text-sm text-red-600">{{ error }}</p>
          }
        </form>

        <div class="mt-4 text-xs text-slate-500">
          Try: <code class="rounded bg-slate-100 px-1 py-0.5">admin</code> /
          <code class="rounded bg-slate-100 px-1 py-0.5">1234</code>
        </div>
      </div>
    </div>
  `,
})
export default class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  error = '';
  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  onSubmit() {
    const { username, password } = this.form.value;
    if (this.auth.login(username!, password!)) {
      const redirectTo = this.route.snapshot.queryParamMap.get('redirectTo') || '/';
      this.router.navigateByUrl(redirectTo);
    } else {
      this.error = 'Invalid credentials';
    }
  }
}
