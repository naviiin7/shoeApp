// src/app/features/admin/products/products-edit/products-edit.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from 'src/app/state/store/app.state';
import { Product } from 'src/app/core/services/product.service';
import * as ProductActions from 'src/app/state/store/products/product.actions';
import { selectProductById } from 'src/app/state/store/products/product.selectors';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-products-edit',
  templateUrl: './products-edit.component.html'
})
export class ProductsEditComponent implements OnInit {

  product: Product = {
    id: 0,
    name: '',
    brand: '',
    category: '',
    price: 0,
    sizes: [],
    inStock: true,
    image: '',
    description: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: Store<AppState>
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.store.select(selectProductById(id))
      .pipe(first())
      .subscribe(p => {
        if (p) {
          this.product = { ...p };
        } else {
          this.router.navigate(['/admin/products']);
        }
      });
  }

  onSizesInput(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input) return;

    this.product.sizes = input.value
      .split(',')
      .map(s => Number(s.trim()))
      .filter(n => !isNaN(n));
  }

  onImageSelected(event: any) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.product.image = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  saveProduct() {
    this.store.dispatch(ProductActions.updateProduct({ product: this.product }));
    this.router.navigate(['/admin/products']);
  }
}
