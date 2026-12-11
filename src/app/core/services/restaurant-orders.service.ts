import { Injectable, signal } from '@angular/core';
import { RESTAURANT_TABLES, type RestaurantTable } from '../data/demo-restaurant';

@Injectable({ providedIn: 'root' })
export class RestaurantOrdersService {
  private readonly tableState = signal<readonly RestaurantTable[]>(RESTAURANT_TABLES);
  readonly tables = this.tableState.asReadonly();

  markOrderServed(orderNumber: string): void {
    const table = this.tableState().find(
      (candidate) => candidate.status === 'occupied' && candidate.order.number === orderNumber,
    );

    if (!table || table.status !== 'occupied') {
      throw new Error(`Order ${orderNumber} was not found.`);
    }

    if (table.order.status !== 'Ready') {
      throw new Error(`Order ${orderNumber} is not ready to be served.`);
    }

    this.tableState.update((tables) =>
      tables.map((candidate) =>
        candidate.status === 'occupied' && candidate.order.number === orderNumber
          ? { ...candidate, order: { ...candidate.order, status: 'Served' } }
          : candidate,
      ),
    );
  }
}
