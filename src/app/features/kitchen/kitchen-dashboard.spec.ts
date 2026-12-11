import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RestaurantOrdersService } from '../../core/services/restaurant-orders.service';
import { KitchenDashboardComponent } from './kitchen-dashboard';

describe('KitchenDashboardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KitchenDashboardComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('lists unserved orders by table with their ordered items', () => {
    const component = TestBed.createComponent(KitchenDashboardComponent).componentInstance;

    expect(component.orders()).toHaveLength(4);
    expect(component.orders().every((order) => order.items.length > 0)).toBe(true);
    expect(component.orders().some((order) => order.status === 'Served')).toBe(false);
  });

  it('filters kitchen tickets by preparation status', () => {
    const component = TestBed.createComponent(KitchenDashboardComponent).componentInstance;

    component.setFilter('Preparing');
    expect(component.visibleOrders()).toHaveLength(2);
    expect(component.visibleOrders().every((order) => order.status === 'Preparing')).toBe(true);
  });

  it('removes an order from the active kitchen queue after it is served', () => {
    const ordersService = TestBed.inject(RestaurantOrdersService);
    ordersService.markOrderServed('1050');
    const component = TestBed.createComponent(KitchenDashboardComponent).componentInstance;

    expect(component.readyCount()).toBe(0);
    expect(component.orders().some((order) => order.number === '1050')).toBe(false);
  });
});
