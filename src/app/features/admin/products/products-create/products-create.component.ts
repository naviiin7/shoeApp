// src/app/features/admin/products/products-create/products-create.component.ts
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from 'src/app/state/store/app.state';
import * as ProductActions from 'src/app/state/store/products/product.actions';
import { ProductService, Product } from 'src/app/core/services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-products-create',
  templateUrl: './products-create.component.html'
})
export class ProductsCreateComponent {
  product: Partial<Product> = {
    name: '',
    brand: '',
    category: '',
    price: 0,
    sizes: [8, 9],
    inStock: true,
    description: '',
    image: ''
  };

  imagePreview: string | null = null;

  constructor(
    private store: Store<AppState>,
    private router: Router,
    private productService: ProductService
  ) {}

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.productService.fileToBase64(file).subscribe(base64 => {
      this.product.image = base64;
      this.imagePreview = base64;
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

  save() {
    if (!this.product.name || !this.product.brand) {
      alert('Name and Brand are required');
      return;
    }

    this.store.dispatch(ProductActions.addProduct({ product: this.product as Product }));
    this.router.navigate(['/admin/products']);
  }

  cancel() {
    this.router.navigate(['/admin/products']);
  }
}
