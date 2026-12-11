import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RestaurantOrdersService } from '../../core/services/restaurant-orders.service';
import { WaiterDashboardComponent } from './waiter-dashboard';

describe('WaiterDashboardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaiterDashboardComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('shows table orders and lets the waiter serve a ready order', () => {
    const component = TestBed.createComponent(WaiterDashboardComponent).componentInstance;

    expect(component.orders()).toHaveLength(5);
    expect(component.inServiceCount()).toBe(4);
    expect(component.readyToServeCount()).toBe(1);

    component.setFilter('Ready');
    expect(component.visibleOrders()).toHaveLength(1);
    expect(component.visibleOrders()[0].tableNumber).toBe('03');

    component.serveOrder('1050');
    expect(component.readyToServeCount()).toBe(0);
    expect(component.servedCount()).toBe(2);
    expect(component.lastServedMessage()).toContain('Table 03');

    const table = TestBed.inject(RestaurantOrdersService)
      .tables()
      .find((candidate) => candidate.status === 'occupied' && candidate.order.number === '1050');
    expect(table?.status).toBe('occupied');
    if (table?.status === 'occupied') {
      expect(table.order.status).toBe('Served');
    }
  });

  it('rejects serving an order that is not ready', () => {
    const component = TestBed.createComponent(WaiterDashboardComponent).componentInstance;

    expect(() => component.serveOrder('1048')).toThrow('is not ready to be served');
  });
});
