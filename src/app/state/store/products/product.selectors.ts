// src/app/state/store/products/product.selectors.ts
import { createSelector, createFeatureSelector } from '@ngrx/store';
import { ProductsState } from './product.models';
import { Product } from 'src/app/core/services/product.service';

// Feature selector
export const selectProductsState =
  createFeatureSelector<ProductsState>('products');

// All products
export const selectAllProducts = createSelector(
  selectProductsState,
  (state) => state.products
);

// Loading (optional - preserve if reducer has loading field)
export const selectProductsLoading = createSelector(
  selectProductsState,
  (state) => (state as any).loading
);

// Error (optional)
export const selectProductsError = createSelector(
  selectProductsState,
  (state) => (state as any).error
);

// By category
export const selectProductsByCategory = (category: string) =>
  createSelector(selectAllProducts, (products: Product[]) =>
    products.filter((p: Product) => p.category === category)
  );

// By ID
export const selectProductById = (id: number) =>
  createSelector(selectAllProducts, (products: Product[]) =>
    products.find((p: Product) => p.id === id)
  );
