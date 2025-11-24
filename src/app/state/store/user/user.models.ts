// src/app/state/store/user/user.models.ts

export interface User {
  id: string;
  name?: string;
  email: string;
  role?: 'admin' | 'user';
}

export interface UsersState {
  users: User[];
  loading: boolean;
  error: any;
}

export const initialUsersState: UsersState = {
  users: [],
  loading: false,
  error: null
};
