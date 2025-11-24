import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { login, loginSuccess, loginFailure, logout } from './auth.actions';
import { AuthService } from '../../../core/services/auth.service';
import { mergeMap, map, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable()
export class AuthEffects {
  constructor(
    private actions$: Actions,
    private authService: AuthService
  ) {}

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(login),
      mergeMap(({ email, password }) =>
        this.authService.login(email, password).pipe(
          map((success) => {
            if (!success) {
              return loginFailure({ error: 'Invalid email or password' });
            }

            const user = this.authService.getCurrentUser();
            return loginSuccess({ user: user! });
          }),
          catchError(() =>
            of(loginFailure({ error: 'Unexpected error' }))
          )
        )
      )
    )
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(logout),
        tap(() => this.authService.logout())
      ),
    { dispatch: false }
  );
}
