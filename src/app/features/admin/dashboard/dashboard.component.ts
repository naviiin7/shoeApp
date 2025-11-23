import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from 'src/app/state/store/app.state';
import { selectAllProducts } from 'src/app/state/store/products/product.selectors';
import { selectAllUsers } from 'src/app/state/store/user/user.selectors';
import { Observable } from 'rxjs';
import { Product } from 'src/app/core/services/product.service';
import { map } from 'rxjs/operators';
import * as ProductActions from 'src/app/state/store/products/product.actions';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  products$: Observable<Product[]>;
  productsByCategory$: Observable<any[]>;
  stockChartData$: Observable<any[]>;
  usersCount$: Observable<number>;

  // ngx-charts settings
  view: [number, number] = [700, 300];
  showLegend = true;
  showLabels = true;

  constructor(private store: Store<AppState>) {
    this.products$ = this.store.select(selectAllProducts);
    this.productsByCategory$ = this.products$.pipe(
      map(products => {
        const mapC: Record<string, number> = {};
        products.forEach(p => mapC[p.category] = (mapC[p.category] || 0) + 1);
        return Object.keys(mapC).map(k => ({ name: k, value: mapC[k] }));
      })
    );

    this.stockChartData$ = this.products$.pipe(
      map(products => {
        const inStock = products.filter(p => p.inStock).length;
        const out = products.length - inStock;
        return [
          { name: 'In Stock', value: inStock },
          { name: 'Out of Stock', value: out }
        ];
      })
    );

    this.usersCount$ = this.store.select(selectAllUsers).pipe(map(u => u.length));
  }

  ngOnInit() {
    this.store.dispatch(ProductActions.loadProducts());
  }
}
