import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { OrderStatus, TableOrder } from '../../core/data/demo-restaurant';
import { RestaurantOrdersService } from '../../core/services/restaurant-orders.service';

export type WaiterFilter = 'All' | 'New' | 'Preparing' | 'Ready' | 'Served';

export interface WaiterOrder extends TableOrder {
  tableNumber: string;
}

@Component({
  selector: 'app-waiter-dashboard',
  imports: [RouterLink],
  templateUrl: './waiter-dashboard.html',
  styleUrl: './waiter-dashboard.scss',
})
export class WaiterDashboardComponent {
  private readonly ordersService = inject(RestaurantOrdersService);

  readonly filters: WaiterFilter[] = ['All', 'New', 'Preparing', 'Ready', 'Served'];
  readonly activeFilter = signal<WaiterFilter>('All');
  readonly lastServedMessage = signal('');

  readonly orders = computed(() =>
    this.ordersService
      .tables()
      .flatMap((table) =>
        table.status === 'occupied' ? [{ ...table.order, tableNumber: table.number }] : [],
      )
      .sort((first, second) => first.elapsedMinutes - second.elapsedMinutes),
  );

  readonly visibleOrders = computed(() => {
    const filter = this.activeFilter();
    const orders = this.orders();

    return filter === 'All' ? orders : orders.filter((order) => order.status === filter);
  });

  readonly inServiceCount = computed(
    () => this.orders().filter((order) => order.status !== 'Served').length,
  );
  readonly readyToServeCount = computed(
    () => this.orders().filter((order) => order.status === 'Ready').length,
  );
  readonly servedCount = computed(
    () => this.orders().filter((order) => order.status === 'Served').length,
  );

  orderCount(filter: WaiterFilter): number {
    return filter === 'All'
      ? this.orders().length
      : this.orders().filter((order) => order.status === filter).length;
  }

  setFilter(filter: WaiterFilter): void {
    this.activeFilter.set(filter);
  }

  serveOrder(orderNumber: string): void {
    const order = this.orders().find((candidate) => candidate.number === orderNumber);

    if (!order) {
      throw new Error(`Order ${orderNumber} was not found.`);
    }

    this.ordersService.markOrderServed(orderNumber);
    this.lastServedMessage.set(
      `Table ${order.tableNumber}, order #${order.number}, marked served.`,
    );
  }

  statusClass(status: OrderStatus): string {
    return `status-${status.toLowerCase()}`;
  }
}
