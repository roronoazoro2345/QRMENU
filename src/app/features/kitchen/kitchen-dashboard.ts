import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { type OrderStatus, type TableOrder } from '../../core/data/demo-restaurant';
import { RestaurantOrdersService } from '../../core/services/restaurant-orders.service';

export type KitchenFilter = 'All' | 'New' | 'Preparing' | 'Ready';

export interface KitchenOrder extends TableOrder {
  tableNumber: string;
}

@Component({
  selector: 'app-kitchen-dashboard',
  imports: [RouterLink],
  templateUrl: './kitchen-dashboard.html',
  styleUrl: './kitchen-dashboard.scss',
})
export class KitchenDashboardComponent {
  private readonly ordersService = inject(RestaurantOrdersService);
  readonly orders = computed(() =>
    this.ordersService
      .tables()
      .flatMap((table) => {
        if (table.status !== 'occupied' || table.order.status === 'Served') {
          return [];
        }

        return [{ ...table.order, tableNumber: table.number }];
      })
      .sort((first, second) => first.elapsedMinutes - second.elapsedMinutes),
  );
  readonly filters: KitchenFilter[] = ['All', 'New', 'Preparing', 'Ready'];
  readonly activeFilter = signal<KitchenFilter>('All');

  readonly visibleOrders = computed(() => {
    const filter = this.activeFilter();
    const orders = this.orders();
    return filter === 'All' ? orders : orders.filter((order) => order.status === filter);
  });

  readonly newCount = computed(
    () => this.orders().filter((order) => order.status === 'New').length,
  );
  readonly preparingCount = computed(
    () => this.orders().filter((order) => order.status === 'Preparing').length,
  );
  readonly readyCount = computed(
    () => this.orders().filter((order) => order.status === 'Ready').length,
  );

  setFilter(filter: KitchenFilter): void {
    this.activeFilter.set(filter);
  }

  statusClass(status: OrderStatus): string {
    return `status-${status.toLowerCase()}`;
  }
}
