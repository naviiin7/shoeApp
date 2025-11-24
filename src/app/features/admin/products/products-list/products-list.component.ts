import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

import { AppState } from 'src/app/state/store/app.state';
import { Product } from 'src/app/core/services/product.service';

import { selectAllProducts } from 'src/app/state/store/products/product.selectors';
import * as ProductActions from 'src/app/state/store/products/product.actions';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss']
})
export class ProductsListComponent implements OnInit {

  products$: Observable<Product[]>;

  constructor(
    private store: Store<AppState>,
    private router: Router
  ) {
    this.products$ = this.store.select(selectAllProducts);
  }

  ngOnInit(): void {
    // load products into store
    this.store.dispatch(ProductActions.loadProducts());
  }

  editProduct(id: number) {
    this.router.navigate(['/admin/products/edit', id]);
  }

  deleteProduct(id: number) {
    if (confirm('Delete this product?')) {
      this.store.dispatch(ProductActions.deleteProduct({ id }));
    }
  }
}
