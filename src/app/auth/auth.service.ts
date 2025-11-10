import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  private readonly KEY = 'isLoggedIn';


  private readonly VALID_USER = 'admin';
  private readonly VALID_PASS = '1234';

  isLoggedIn$ = new BehaviorSubject<boolean>(localStorage.getItem(this.KEY) === 'true');
  get loggedIn(): boolean { return this.isLoggedIn$.value; }

  login(username: string, password: string): boolean {
    const ok = username === this.VALID_USER && password === this.VALID_PASS;
    this.isLoggedIn$.next(ok);
    localStorage.setItem(this.KEY, ok ? 'true' : 'false');
    return ok;
  }

  logout() {
    this.isLoggedIn$.next(false);
    localStorage.setItem(this.KEY, 'false');
    this.router.navigate(['/login']);
  }
}
