// src/app/features/admin/admin.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AdminRoutingModule } from './admin-routing.module';

// Layout
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';

// Dashboard
import { DashboardComponent } from './dashboard/dashboard.component';

// Products
import { ProductsListComponent } from './products/products-list/products-list.component';
import { ProductsCreateComponent } from './products/products-create/products-create.component';
import { ProductsEditComponent } from './products/products-edit/products-edit.component';

// Users
import { UserListComponent } from './users/user-list/user-list.component';

// Orders (admin)
import { OrdersListComponent } from './orders/order-list/order-list.component';

import { NgxChartsModule } from '@swimlane/ngx-charts';

@NgModule({
  declarations: [
    AdminLayoutComponent,
    SidebarComponent,
    DashboardComponent,

    ProductsListComponent,
    ProductsCreateComponent,
    ProductsEditComponent,

    // Users & Orders admin components
    UserListComponent,
    OrdersListComponent
  ],
  imports: [
    CommonModule,         // <-- provides currency pipe, ngIf/ngFor, etc.
    FormsModule,
    RouterModule,
    AdminRoutingModule,
    NgxChartsModule,
  ],
})
export class AdminModule {}
