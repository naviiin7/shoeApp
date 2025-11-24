// src/app/state/store/app.state.ts
import { AuthState } from './auth/auth.models';
import { ProductsState } from './products/product.models';
import { UsersState } from './user/user.models';

export interface AppState {
  auth: AuthState;
  products: ProductsState;
  user: UsersState;
}
