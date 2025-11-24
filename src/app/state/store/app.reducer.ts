// src/app/state/store/app.reducer.ts
import { ActionReducerMap } from '@ngrx/store';

import { authReducer } from './auth/auth.reducer';
import { productsReducer } from './products/product.reducer';
import { usersReducer } from './user/user.reducer';

export const appReducers: ActionReducerMap<any> = {
  auth: authReducer,
  products: productsReducer,
  user: usersReducer
};
