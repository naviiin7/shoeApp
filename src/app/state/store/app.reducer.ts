import { ActionReducerMap } from '@ngrx/store';
import { AppState } from './app.state';

import { authReducer } from './auth/auth.reducer';
import { productsReducer } from './products/product.reducer';
import { usersReducer } from './user/user.reducer';

export const appReducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  products: productsReducer,
  user: usersReducer
};
