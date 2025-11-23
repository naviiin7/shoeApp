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

// Loading
export const selectProductsLoading = createSelector(
  selectProductsState,
  (state) => state.loading
);

// Error
export const selectProductsError = createSelector(
  selectProductsState,
  (state) => state.error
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
