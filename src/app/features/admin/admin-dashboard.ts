import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { type OrderStatus, type TableOrder } from '../../core/data/demo-restaurant';
import { RestaurantOrdersService } from '../../core/services/restaurant-orders.service';

export type TableFilter = 'All' | 'Occupied' | 'Free';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboardComponent {
  private readonly ordersService = inject(RestaurantOrdersService);
  readonly tables = this.ordersService.tables;
  readonly filters: TableFilter[] = ['All', 'Occupied', 'Free'];
  readonly activeFilter = signal<TableFilter>('All');
  readonly selectedTableNumber = signal<string | null>('01');

  readonly visibleTables = computed(() => {
    const filter = this.activeFilter();

    return this.tables().filter(
      (table) =>
        filter === 'All' ||
        (filter === 'Occupied' && table.status === 'occupied') ||
        (filter === 'Free' && table.status === 'free'),
    );
  });

  readonly selectedTable = computed(
    () => this.tables().find((table) => table.number === this.selectedTableNumber()) ?? null,
  );

  readonly occupiedCount = computed(
    () => this.tables().filter((table) => table.status === 'occupied').length,
  );

  readonly freeCount = computed(
    () => this.tables().filter((table) => table.status === 'free').length,
  );

  readonly activeOrderCount = computed(
    () =>
      this.tables().filter(
        (table) => table.status === 'occupied' && table.order.status !== 'Served',
      ).length,
  );

  selectTable(tableNumber: string): void {
    this.selectedTableNumber.set(tableNumber);
  }

  setFilter(filter: TableFilter): void {
    this.activeFilter.set(filter);
    const firstTable = this.tables().find(
      (table) =>
        filter === 'All' ||
        (filter === 'Occupied' && table.status === 'occupied') ||
        (filter === 'Free' && table.status === 'free'),
    );

    this.selectedTableNumber.set(firstTable?.number ?? null);
  }

  orderTotal(order: TableOrder): number {
    return order.items.reduce((total, item) => total + item.quantity * item.unitPrice, 0);
  }

  statusClass(status: OrderStatus): string {
    return `status-${status.toLowerCase()}`;
  }
}
