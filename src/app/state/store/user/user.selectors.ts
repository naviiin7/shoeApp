import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UsersState } from './user.models';

export const selectUsersState = createFeatureSelector<UsersState>('user');

export const selectAllUsers = createSelector(
  selectUsersState,
  (state) => (state && Array.isArray(state.users) ? state.users : [])
);

export const selectUsersLoading = createSelector(
  selectUsersState,
  (state) => state ? (state as any).loading : false
);

export const selectUsersError = createSelector(
  selectUsersState,
  (state) => state ? (state as any).error : null
);
