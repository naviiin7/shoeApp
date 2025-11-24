// src/app/state/store/products/product.reducer.ts
import { createReducer, on } from '@ngrx/store';
import { ProductsState, initialProductsState } from './product.models';
import * as ProductActions from './product.actions';

export const productsReducer = createReducer(
  initialProductsState,
  on(ProductActions.loadProducts, (state) => ({ ...state, loading: true, error: null })),
  on(ProductActions.loadProductsSuccess, (state, { products }) => ({ ...state, loading: false, products })),
  on(ProductActions.loadProductsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(ProductActions.addProduct, (state) => ({ ...state, loading: true, error: null })),
  on(ProductActions.addProductSuccess, (state, { product }) => ({
    ...state,
    loading: false,
    products: [product, ...state.products]
  })),
  on(ProductActions.addProductFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(ProductActions.updateProduct, (state) => ({ ...state, loading: true, error: null })),
  on(ProductActions.updateProductSuccess, (state, { product }) => ({
    ...state,
    loading: false,
    products: state.products.map(p => (p.id === product.id ? product : p))
  })),
  on(ProductActions.updateProductFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(ProductActions.deleteProduct, (state) => ({ ...state, loading: true, error: null })),
  on(ProductActions.deleteProductSuccess, (state, { id }) => ({
    ...state,
    loading: false,
    products: state.products.filter(p => p.id !== id)
  })),
  on(ProductActions.deleteProductFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
