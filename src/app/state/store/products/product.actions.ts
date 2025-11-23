// src/app/state/store/products/product.actions.ts
import { createAction, props } from '@ngrx/store';
import { Product } from 'src/app/core/services/product.service';

// Load
export const loadProducts = createAction('[Products] Load Products');
export const loadProductsSuccess = createAction(
  '[Products] Load Products Success',
  props<{ products: Product[] }>()
);
export const loadProductsFailure = createAction(
  '[Products] Load Products Failure',
  props<{ error: any }>()
);

// Add
export const addProduct = createAction(
  '[Products] Add Product',
  props<{ product: Partial<Product> }>()
);
export const addProductSuccess = createAction(
  '[Products] Add Product Success',
  props<{ product: Product }>()
);
export const addProductFailure = createAction(
  '[Products] Add Product Failure',
  props<{ error: any }>()
);

// Update
export const updateProduct = createAction(
  '[Products] Update Product',
  props<{ product: Product }>()
);
export const updateProductSuccess = createAction(
  '[Products] Update Product Success',
  props<{ product: Product }>()
);
export const updateProductFailure = createAction(
  '[Products] Update Product Failure',
  props<{ error: any }>()
);

// Delete
export const deleteProduct = createAction(
  '[Products] Delete Product',
  props<{ id: number }>()
);
export const deleteProductSuccess = createAction(
  '[Products] Delete Product Success',
  props<{ id: number }>()
);
export const deleteProductFailure = createAction(
  '[Products] Delete Product Failure',
  props<{ error: any }>()
);
