import { Component, OnInit } from '@angular/core';
import { OrderService, Order } from 'src/app/core/services/order.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-orders-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss']
})
export class OrdersListComponent implements OnInit {
  orders$!: Observable<Order[]>;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.orders$ = this.orderService.getAllOrders();
  }

  viewOrder(orderId: string) {
    const o = this.orderService.getOrderById(orderId);
    if (!o) {
      alert('Order not found');
      return;
    }
    // Simple viewer (replace with modal if you have one)
    alert(
      `Order ${o.id}\nTotal: ${o.total}\nStatus: ${o.status}\nDate: ${o.date}\nItems: ${
        o.items?.length ?? 0
      }`
    );
  }

  markShipped(orderId: string) {
    const orders = JSON.parse(localStorage.getItem('sv_orders') || '[]') as any[];
    const idx = orders.findIndex((x: any) => String(x.id) === String(orderId));
    if (idx >= 0) {
      orders[idx].status = 'Shipped';
      localStorage.setItem('sv_orders', JSON.stringify(orders));
      this.orders$ = this.orderService.getAllOrders();
      alert('Marked as shipped');
    } else {
      alert('Order not found');
    }
  }

  deleteOrder(orderId: string) {
    if (!confirm('Delete order? This will remove it from localStorage.')) return;
    const orders = (JSON.parse(localStorage.getItem('sv_orders') || '[]') as any[]).filter(
      o => String(o.id) !== String(orderId)
    );
    localStorage.setItem('sv_orders', JSON.stringify(orders));
    this.orders$ = this.orderService.getAllOrders();
  }
}
