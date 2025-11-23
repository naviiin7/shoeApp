import { createReducer, on } from '@ngrx/store';
import { ProductsState, initialProductsState } from './product.models';
import * as ProductActions from './product.actions';

export const productsReducer = createReducer(
  initialProductsState,

  on(ProductActions.loadProducts, (state): ProductsState => ({ ...state, loading: true, error: null })),
  on(ProductActions.loadProductsSuccess, (state, { products }): ProductsState => ({ ...state, products, loading: false })),
  on(ProductActions.loadProductsFailure, (state, { error }): ProductsState => ({ ...state, loading: false, error })),

  on(ProductActions.addProduct, (state): ProductsState => ({ ...state, loading: true })),
  on(ProductActions.addProductSuccess, (state, { product }): ProductsState => ({ ...state, products: [product, ...state.products], loading: false })),
  on(ProductActions.addProductFailure, (state, { error }): ProductsState => ({ ...state, loading: false, error })),

  on(ProductActions.updateProduct, (state): ProductsState => ({ ...state, loading: true })),
  on(ProductActions.updateProductSuccess, (state, { product }): ProductsState => ({
    ...state,
    products: state.products.map(p => p.id === product.id ? product : p),
    loading: false
  })),
  on(ProductActions.updateProductFailure, (state, { error }): ProductsState => ({ ...state, loading: false, error })),

  on(ProductActions.deleteProduct, (state): ProductsState => ({ ...state, loading: true })),
  on(ProductActions.deleteProductSuccess, (state, { id }): ProductsState => ({
    ...state,
    products: state.products.filter(p => p.id !== id),
    loading: false
  })),
  on(ProductActions.deleteProductFailure, (state, { error }): ProductsState => ({ ...state, loading: false, error }))
);
