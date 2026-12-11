import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RESTAURANT_TABLES } from '../../core/data/demo-restaurant';
import { AdminDashboardComponent } from './admin-dashboard';

describe('AdminDashboardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminDashboardComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('summarizes free tables, occupied tables, and active orders', () => {
    const component = TestBed.createComponent(AdminDashboardComponent).componentInstance;

    expect(RESTAURANT_TABLES).toHaveLength(12);
    expect(component.occupiedCount()).toBe(5);
    expect(component.freeCount()).toBe(7);
    expect(component.activeOrderCount()).toBe(4);
  });

  it('shows the selected table order and filters free tables', () => {
    const component = TestBed.createComponent(AdminDashboardComponent).componentInstance;
    const selectedTable = component.selectedTable();

    if (!selectedTable || selectedTable.status !== 'occupied') {
      throw new Error('Expected the initially selected table to have an order.');
    }
    expect(selectedTable.order.items.length).toBeGreaterThan(0);

    component.setFilter('Free');
    expect(component.visibleTables()).toHaveLength(7);
    expect(component.selectedTable()?.status).toBe('free');
  });
});
