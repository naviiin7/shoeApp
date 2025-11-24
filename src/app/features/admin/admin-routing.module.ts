import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AdminLayoutComponent } from './admin-layout/admin-layout.component';

// Dashboard
import { DashboardComponent } from './dashboard/dashboard.component';

// Products
import { ProductsListComponent } from './products/products-list/products-list.component';
import { ProductsCreateComponent } from './products/products-create/products-create.component';
import { ProductsEditComponent } from './products/products-edit/products-edit.component';

// Users & Orders (admin views)
import { UserListComponent } from './users/user-list/user-list.component';
import { OrdersListComponent } from './orders/order-list/order-list.component';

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

      // USERS (Admin)
      { path: 'users', component: UserListComponent },

      // ORDERS (Admin)
      { path: 'orders', component: OrdersListComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
