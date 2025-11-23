import { createReducer, on } from '@ngrx/store';
import { login, loginSuccess, loginFailure, logout } from './auth.actions';
import { AuthState, initialAuthState } from './auth.models';

export const authReducer = createReducer(
  initialAuthState,

  on(login, (state): AuthState => ({
    ...state,
    loading: true,
    error: null
  })),

  on(loginSuccess, (state, { user }): AuthState => ({
    ...state,
    user,
    loading: false,
    error: null
  })),

  on(loginFailure, (state, { error }): AuthState => ({
    ...state,
    loading: false,
    error
  })),

  on(logout, (state): AuthState => ({
    ...state,
    user: null,
    loading: false
  }))
);
