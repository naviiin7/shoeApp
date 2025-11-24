import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AdminLayoutComponent } from './admin-layout/admin-layout.component';

// Dashboard
import { DashboardComponent } from './dashboard/dashboard.component';

// Products (valid existing paths)
import { ProductsListComponent } from './products/products-list/products-list.component';
import { ProductsCreateComponent } from './products/products-create/products-create.component';
import { ProductsEditComponent } from './products/products-edit/products-edit.component';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '', component: DashboardComponent },

      // PRODUCTS
      { path: 'products', component: ProductsListComponent },
      { path: 'products/create', component: ProductsCreateComponent },
      { path: 'products/edit/:id', component: ProductsEditComponent },

      // PLACEHOLDERS to avoid menu errors
      { path: 'users', component: DashboardComponent },
      { path: 'orders', component: DashboardComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
