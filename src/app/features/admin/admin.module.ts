// src/app/features/admin/admin.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { AdminRoutingModule } from './admin-routing.module';

// layout + sidebar
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';

// dashboard
import { DashboardComponent } from './dashboard/dashboard.component';

// PRODUCTS – fixed paths for nested component folders
import { ProductsListComponent } from './products/products-list/products-list.component';
import { ProductsCreateComponent } from './products/products-create/products-create.component';
import { ProductsEditComponent } from './products/products-edit/products-edit.component';

@NgModule({
  declarations: [
    AdminLayoutComponent,
    SidebarComponent,
    DashboardComponent,
    ProductsListComponent,
    ProductsCreateComponent,
    ProductsEditComponent
  ],
  imports: [
    CommonModule,
    FormsModule,       // <--- required for ngModel usage in admin forms
    RouterModule,
    NgxChartsModule,   // <--- provides ngx-charts components used in Dashboard
    AdminRoutingModule
  ]
})
export class AdminModule {}
