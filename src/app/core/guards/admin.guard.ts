// src/app/core/guards/admin.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, of } from 'rxjs';
import { map, take, catchError } from 'rxjs/operators';
import { AuthService } from 'src/app/core/services/auth.service'; // your existing service
import { AppState } from 'src/app/state/store/app.state';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(
    private store: Store<AppState>,
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): Observable<boolean | UrlTree> {
    // Try to use NgRx selector if present: attempt to select current user role from store.
    // We try common selector names. If none exist, fallback to AuthService.isAdmin().
    // This guard never throws; on failure, navigates to home.
    try {
      // Attempt common selector import dynamically (safe): select from store state directly
      return this.store.select((state: any) => {
        // check a few plausible places for the current user or role
        if (state?.auth?.user) {
          return state.auth.user;
        }
        if (state?.authState?.user) {
          return state.authState.user;
        }
        if (state?.user?.currentUser) {
          return state.user.currentUser;
        }
        // fallback undefined -> will trigger fallback to AuthService below
        return undefined;
      }).pipe(
        take(1),
        map((user: any | undefined) => {
          if (user && (user.role === 'admin' || user?.isAdmin === true)) {
            return true;
          }
          // fallback to AuthService
          const fallback = this.authService?.isAdmin?.();
          if (fallback) return true;
          // redirect
          return this.router.createUrlTree(['/']);
        }),
        catchError(() => {
          const fallback = this.authService?.isAdmin?.();
          if (fallback) return of(true);
          return of(this.router.createUrlTree(['/']));
        })
      );
    } catch (err) {
      // If anything goes wrong, use the AuthService fallback
      const ok = this.authService?.isAdmin?.();
      if (ok) return of(true);
      return of(this.router.createUrlTree(['/']));
    }
  }
}
