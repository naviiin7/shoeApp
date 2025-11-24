// src/app/state/store/products/product.models.ts
import { Product } from 'src/app/core/services/product.service';

export interface ProductsState {
  products: Product[];
  loading?: boolean;
  error?: any;
}

export const initialProductsState: ProductsState = {
  products: [],
  loading: false,
  error: null
};
