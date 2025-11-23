import { createReducer, on } from '@ngrx/store';
import { initialUsersState, UsersState } from './user.models';
import * as UserActions from './user.actions';

export const usersReducer = createReducer(
  initialUsersState,

  on(UserActions.loadUsers, (state): UsersState => ({
    ...state,
    loading: true,
    error: null
  })),

  on(UserActions.loadUsersSuccess, (state, { users }): UsersState => ({
    ...state,
    users,
    loading: false
  })),

  on(UserActions.loadUsersFailure, (state, { error }): UsersState => ({
    ...state,
    loading: false,
    error
  }))
);
