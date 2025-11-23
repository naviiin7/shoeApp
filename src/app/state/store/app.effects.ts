import { AuthEffects } from './auth/auth.effects';
import { ProductEffects } from './products/product.effects';
import { UserEffects } from './user/user.effects';

export const appEffects = [
  AuthEffects,
  ProductEffects,
  UserEffects
];
