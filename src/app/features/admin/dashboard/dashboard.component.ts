import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from 'src/app/state/store/app.state';
import { selectAllProducts } from 'src/app/state/store/products/product.selectors';
import { selectAllUsers } from 'src/app/state/store/user/user.selectors';
import { Observable, of } from 'rxjs';
import { Product } from 'src/app/core/services/product.service';
import { map, catchError } from 'rxjs/operators';
import * as ProductActions from 'src/app/state/store/products/product.actions';

// IMPORTANT: If you do not have user actions file, this import can be kept but dispatch guarded in code.
import * as UserActions from 'src/app/state/store/user/user.actions';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  products$: Observable<Product[]>;
  productsByCategory$: Observable<any[]>;
  stockChartData$: Observable<any[]>;
  usersCount$: Observable<number>;

  constructor(private store: Store<AppState>) {
    // select from store; if selectors are not present these will fallback via safe operators
    this.products$ = this.store.select(selectAllProducts).pipe(
      catchError(() => of([]))
    );

    this.productsByCategory$ = this.products$.pipe(
      map(products => {
        const mapC: Record<string, number> = {};
        (products || []).forEach(p => mapC[p.category || 'Uncategorized'] = (mapC[p.category || 'Uncategorized'] || 0) + 1);
        return Object.keys(mapC).map(k => ({ name: k, value: mapC[k] }));
      })
    );

    this.stockChartData$ = this.products$.pipe(
      map(products => {
        const arr = products || [];
        const inStock = arr.filter(p => !!p.inStock).length;
        return [
          { name: 'In Stock', value: inStock },
          { name: 'Out of Stock', value: Math.max(0, arr.length - inStock) }
        ];
      })
    );

    this.usersCount$ = this.store.select(selectAllUsers).pipe(
      map(users => (Array.isArray(users) ? users.length : null)),
      catchError(() => of(null)),
      map(len => {
        if (typeof len === 'number' && len >= 0) return len;
        // fallback: read from AuthService localStorage key 'sv_users'
        try {
          const raw = localStorage.getItem('sv_users') || '[]';
          const u = JSON.parse(raw);
          return Array.isArray(u) ? u.length : 0;
        } catch {
          return 0;
        }
      })
    );
  }

  ngOnInit() {
    // debug log so we can confirm the component is rendered
    // open browser console and look for this message
    // remove afterwards if you want
    // eslint-disable-next-line no-console
    console.log('DashboardComponent init');

    // request load of products; effects should populate store if wired
    try { this.store.dispatch(ProductActions.loadProducts()); } catch {}

    // try dispatch load users if available
    try { this.store.dispatch(UserActions.loadUsers()); } catch {}
  }
}
