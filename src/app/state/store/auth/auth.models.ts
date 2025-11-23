export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role?: 'admin' | 'user';
}

export interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
}

export const initialAuthState: AuthState = {
  user: null,
  loading: false,
  error: null
};
