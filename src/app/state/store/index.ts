// src/app/state/store/index.ts
import { ProductEffects } from './products/product.effects';
import { AuthEffects } from './auth/auth.effects';   // <-- added

// Export reducers from app.reducer
export * from './app.reducer';

// Export effects array for easy registration
export const appEffects = [
  ProductEffects,
  AuthEffects   // <-- included here
];

// Optionally export other things used elsewhere
export * from './app.state';
