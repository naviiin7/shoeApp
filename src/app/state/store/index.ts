// src/app/state/store/index.ts
// central export for reducers/effects/state
import { ProductEffects } from './products/product.effects';

// Export reducers from app.reducer
export * from './app.reducer';

// Export effects array for easy registration
export const appEffects = [
  ProductEffects
];

// Optionally export other things used elsewhere
export * from './app.state';
