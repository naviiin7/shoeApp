// src/app/features/admin/products/products-list/products-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from 'src/app/core/services/product.service';
import { AppState } from 'src/app/state/store/app.state';
import { selectAllProducts } from 'src/app/state/store/products/product.selectors';
import * as ProductActions from 'src/app/state/store/products/product.actions';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-products-list',
  templateUrl: './products-list.component.html'
})
export class ProductsListComponent implements OnInit {
  products$: Observable<Product[]>;

  constructor(private store: Store<AppState>, private router: Router) {
    this.products$ = this.store.select(selectAllProducts);
  }

  ngOnInit() {
    this.store.dispatch(ProductActions.loadProducts());
  }

  onCreate() {
    this.router.navigate(['admin/products/create']);
  }

  onEdit(p: Product) {
    this.router.navigate(['admin/products/edit', p.id]);
  }

  onDelete(id: number) {
    if (confirm('Delete this product?')) {
      this.store.dispatch(ProductActions.deleteProduct({ id }));
    }
  }
}
